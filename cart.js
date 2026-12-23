/* ==========================================================================
   A² CAFÉ — Add to Cart
   - Stores only { itemId, variantId, qty } in localStorage; prices always
     come from menu-data.js (never from storage).
   - Adds an ADD control to every menu row, a cart pill, a cart drawer with
     quantity steppers / remove, and an option picker for variant dishes.
   - Reuses the site's design tokens and body.locked pattern.
   ========================================================================== */

(() => {
  "use strict";

  const menu = window.A2_MENU;
  if (!menu || !menu.items) return;

  const STORAGE_KEY = "a2_cart_v1";
  const MAX_QTY = Number(menu.maxQtyPerLine) || 20;
  const WHATSAPP = String(menu.whatsapp || "918143078777").replace(/\D/g, "");

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  const keyOf = (itemId, variantId) => `${itemId}::${variantId || ""}`;

  /* ————————————————————————————— STATE ————————————————————————————— */

  let lines = []; // [{ itemId, variantId, qty }]

  const findLine = (itemId, variantId = "") =>
    lines.find((line) => line.itemId === itemId && (line.variantId || "") === (variantId || ""));

  const resolveLine = (line) => {
    const item = menu.items[line.itemId];
    if (!item) return null;
    let variant = null;
    if (Array.isArray(item.variants) && item.variants.length) {
      variant = item.variants.find((v) => v.id === line.variantId) || null;
      if (!variant) return null;
    }
    const unitPrice = variant ? variant.price : item.price;
    return {
      key: keyOf(item.id, variant ? variant.id : ""),
      itemId: item.id,
      variantId: variant ? variant.id : "",
      qty: line.qty,
      item,
      variant,
      name: item.name,
      variantLabel: variant ? variant.label : "",
      unitPrice,
      lineTotal: unitPrice * line.qty,
    };
  };

  const getLines = () => lines.map(resolveLine).filter(Boolean);
  const getCount = () => getLines().reduce((sum, line) => sum + line.qty, 0);
  const getSubtotal = () => getLines().reduce((sum, line) => sum + line.lineTotal, 0);

  const load = () => {
    let raw = null;
    let parsed = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return [];
    }
    if (!raw) return [];
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
    const saved = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.lines) ? parsed.lines : [];
    const merged = new Map();
    saved.forEach((entry) => {
      if (!entry || typeof entry.itemId !== "string") return;
      const item = menu.items[entry.itemId];
      if (!item) return;
      let variantId = "";
      if (Array.isArray(item.variants) && item.variants.length) {
        const variant = item.variants.find((v) => v.id === entry.variantId);
        if (!variant) return;
        variantId = variant.id;
      }
      const qty = Math.floor(Number(entry.qty));
      if (!Number.isFinite(qty) || qty < 1) return;
      const key = keyOf(item.id, variantId);
      const existing = merged.get(key);
      if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty);
      else merged.set(key, { itemId: item.id, variantId, qty: Math.min(MAX_QTY, qty) });
    });
    return Array.from(merged.values());
  };

  const persist = () => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          v: 1,
          lines: lines.map(({ itemId, variantId, qty }) => ({ itemId, variantId, qty })),
        })
      );
    } catch {
      /* Storage unavailable (private mode / quota) — keep the cart in memory. */
    }
  };

  /* ————————————————————————————— UI REFS ————————————————————————————— */

  const rowActions = new Map(); // row element -> action container
  let dock = null;
  let drawer = null;
  let overlay = null;
  let itemsEl = null;
  let drawerCount = null;
  let drawerSubtotal = null;
  let primaryLink = null;
  let picker = null;
  let pickerOverlay = null;
  let pickerTitle = null;
  let pickerBody = null;
  let toast = null;

  let drawerOpen = false;
  let pickerOpen = false;
  let pickerItemId = null;
  let lastFocus = null;
  let pickerLastRow = null;
  let toastTimer = 0;

  /* ————————————————————————————— HELPERS ————————————————————————————— */

  const itemLabel = (item, variantId = "") => {
    const variant =
      variantId && Array.isArray(item.variants) ? item.variants.find((v) => v.id === variantId) : null;
    return variant ? `${item.name} (${variant.label})` : item.name;
  };

  const thumbHTML = (item, extraClass = "") =>
    `<span class="a2-thumb ${extraClass}" aria-hidden="true"><img src="${esc(item.image)}" alt="" width="56" height="56" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;

  const addButtonHTML = (item, variantId = "") =>
    `<button class="a2-add-btn" type="button" data-a2-act="add" data-a2-item="${esc(item.id)}" data-a2-variant="${esc(variantId)}" aria-label="Add ${esc(itemLabel(item, variantId))} to cart">ADD</button>`;

  const stepperHTML = (item, variantId = "", qty = 1) => {
    const label = itemLabel(item, variantId);
    return (
      `<div class="a2-stepper" role="group" aria-label="Quantity of ${esc(label)}">` +
      `<button class="a2-step-btn" type="button" data-a2-act="dec" data-a2-item="${esc(item.id)}" data-a2-variant="${esc(variantId)}" aria-label="Decrease quantity of ${esc(label)}">−</button>` +
      `<span class="a2-stepper-qty">${qty}</span>` +
      `<button class="a2-step-btn" type="button" data-a2-act="inc" data-a2-item="${esc(item.id)}" data-a2-variant="${esc(variantId)}" aria-label="Increase quantity of ${esc(label)}">+</button>` +
      `</div>`
    );
  };

  const optionsButtonHTML = (item, count = 0) =>
    `<button class="a2-add-btn a2-add-btn--options${count ? " is-in-cart" : ""}" type="button" data-a2-act="open" data-a2-item="${esc(item.id)}" aria-haspopup="dialog" aria-controls="a2VariantPicker" aria-label="${
      count ? `Choose an option for ${esc(item.name)}, ${count} in cart` : `Choose an option for ${esc(item.name)}`
    }">ADD${count ? `<span class="a2-add-count" aria-hidden="true">${count}</span>` : ""}</button>`;

  const buildWhatsAppMessage = (snapshot = getCartSnapshot()) => {
    if (!snapshot.lines.length) return "";
    const rows = snapshot.lines.map((line) => {
      const name = line.variantLabel ? `${line.name} (${line.variantLabel})` : line.name;
      return `• ${line.qty} × ${name} — ${formatINR(line.lineTotal)}`;
    });
    return [
      "Hi A² Café, I'd like to order:",
      "",
      ...rows,
      "",
      `Total order amount: ${formatINR(snapshot.subtotal)}`,
    ].join("\n");
  };

  const buildWhatsAppUrl = (snapshot = getCartSnapshot()) => {
    const message = buildWhatsAppMessage(snapshot);
    return message ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}` : "";
  };

  const getCartSnapshot = () => {
    const resolved = getLines();
    return {
      lines: resolved.map((line) => ({
        key: line.key,
        itemId: line.itemId,
        variantId: line.variantId,
        qty: line.qty,
        name: line.name,
        variantLabel: line.variantLabel,
        unitPrice: line.unitPrice,
        lineTotal: line.lineTotal,
        image: line.item.image,
      })),
      count: resolved.reduce((sum, line) => sum + line.qty, 0),
      subtotal: resolved.reduce((sum, line) => sum + line.lineTotal, 0),
    };
  };

  /* ————————————————————————————— ACTIONS ————————————————————————————— */

  const announce = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1900);
  };

  const commit = (message = "") => {
    persist();
    render();
    if (message) announce(message);
  };

  const add = (itemId, variantId = "", qty = 1) => {
    const item = menu.items[itemId];
    if (!item) return;
    let variant = null;
    if (Array.isArray(item.variants) && item.variants.length) {
      variant = item.variants.find((v) => v.id === variantId) || null;
      if (!variant) return;
    }
    const resolvedVariantId = variant ? variant.id : "";
    const amount = Math.max(1, Math.floor(Number(qty)) || 1);
    const existing = findLine(item.id, resolvedVariantId);
    if (existing) {
      if (existing.qty >= MAX_QTY) {
        announce(`Maximum ${MAX_QTY} of one item per order`);
        return;
      }
      existing.qty = Math.min(MAX_QTY, existing.qty + amount);
    } else {
      lines.push({ itemId: item.id, variantId: resolvedVariantId, qty: Math.min(MAX_QTY, amount) });
    }
    commit(`${itemLabel(item, resolvedVariantId)} added to cart`);
  };

  const increase = (itemId, variantId = "") => {
    const line = findLine(itemId, variantId);
    if (!line) return;
    if (line.qty >= MAX_QTY) {
      announce(`Maximum ${MAX_QTY} of one item per order`);
      return;
    }
    line.qty += 1;
    commit();
  };

  const removeAt = (itemId, variantId = "") => {
    const before = lines.length;
    lines = lines.filter((line) => !(line.itemId === itemId && (line.variantId || "") === (variantId || "")));
    if (lines.length === before) return;
    commit("Item removed from cart");
  };

  const decrease = (itemId, variantId = "") => {
    const line = findLine(itemId, variantId);
    if (!line) return;
    if (line.qty <= 1) {
      removeAt(itemId, variantId);
      return;
    }
    line.qty -= 1;
    commit();
  };

  const clear = () => {
    if (!lines.length) return;
    lines = [];
    commit("Cart cleared");
  };

  /* ————————————————————————————— ROW DECORATION ————————————————————————————— */

  const decorateRows = () => {
    $$("[data-item-id]").forEach((row) => {
      const item = menu.items[row.dataset.itemId];
      if (!item) return;
      row.classList.add("a2-order-row");

      const thumb = document.createElement("span");
      thumb.className = "a2-thumb a2-thumb--row";
      thumb.setAttribute("aria-hidden", "true");
      thumb.innerHTML = `<img src="${esc(item.image)}" alt="" width="56" height="56" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
      row.insertBefore(thumb, row.firstChild);

      const action = document.createElement("span");
      action.className = "a2-row-action";
      row.appendChild(action);
      rowActions.set(row, action);
    });
  };

  const renderRowActions = () => {
    rowActions.forEach((actionEl, row) => {
      const item = menu.items[row.dataset.itemId];
      if (!item) return;
      const variants = Array.isArray(item.variants) ? item.variants : [];

      if (variants.length > 1) {
        const count = variants.reduce((sum, v) => sum + ((findLine(item.id, v.id) || {}).qty || 0), 0);
        actionEl.innerHTML = optionsButtonHTML(item, count);
      } else {
        const variantId = variants.length === 1 ? variants[0].id : "";
        const line = findLine(item.id, variantId);
        actionEl.innerHTML = line ? stepperHTML(item, variantId, line.qty) : addButtonHTML(item, variantId);
      }
    });
  };

  /* ————————————————————————————— CART CHROME ————————————————————————————— */

  const buildChrome = () => {
    dock = document.createElement("button");
    dock.type = "button";
    dock.className = "a2-cart-dock";
    dock.setAttribute("data-a2-open-cart", "");
    dock.setAttribute("aria-haspopup", "dialog");
    dock.setAttribute("aria-controls", "a2CartDrawer");
    dock.innerHTML =
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8h13l-1.1 11.2a1 1 0 0 1-1 .8H7.6a1 1 0 0 1-1-.8L5.5 8Z"/><path d="M9 8V6.4a3 3 0 0 1 6 0V8"/></svg>` +
      `<span class="a2-dock-label">CART</span>` +
      `<span class="a2-dock-count" data-a2-count>0</span>` +
      `<span class="a2-dock-total" data-a2-subtotal>₹0</span>`;

    overlay = document.createElement("div");
    overlay.className = "a2-cart-overlay";
    overlay.setAttribute("data-a2-close-cart", "");
    overlay.setAttribute("aria-hidden", "true");

    drawer = document.createElement("aside");
    drawer.className = "a2-cart-drawer";
    drawer.id = "a2CartDrawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-labelledby", "a2CartTitle");
    drawer.setAttribute("aria-hidden", "true");
    drawer.tabIndex = -1;
    drawer.innerHTML =
      `<div class="a2-cart-head">` +
      `<div><p class="a2-cart-eyebrow">YOUR ORDER</p><h2 class="a2-cart-title" id="a2CartTitle">YOUR CART <span class="a2-cart-badge" data-a2-drawer-count>0</span></h2></div>` +
      `<button class="a2-icon-btn" type="button" data-a2-close-cart aria-label="Close cart">✕</button>` +
      `</div>` +
      `<div class="a2-cart-items" data-a2-items></div>` +
      `<div class="a2-cart-foot">` +
      `<div class="a2-cart-subtotal"><span>TOTAL ORDER AMOUNT</span><strong data-a2-drawer-subtotal>₹0</strong></div>` +
      `<p class="a2-cart-note">Checkout continues with A² Café on WhatsApp, where availability and delivery or dine-in details are confirmed.</p>` +
      `<a class="a2-cart-primary is-disabled" data-a2-whatsapp href="#" aria-disabled="true" tabindex="-1" target="_blank" rel="noopener noreferrer">PROCEED TO CHECKOUT <span aria-hidden="true">↗</span></a>` +
      `<button class="a2-cart-continue" type="button" data-a2-close-cart>CONTINUE BROWSING</button>` +
      `</div>`;

    pickerOverlay = document.createElement("div");
    pickerOverlay.className = "a2-picker-overlay";
    pickerOverlay.setAttribute("data-a2-close-picker", "");
    pickerOverlay.setAttribute("aria-hidden", "true");

    picker = document.createElement("div");
    picker.className = "a2-picker";
    picker.id = "a2VariantPicker";
    picker.setAttribute("role", "dialog");
    picker.setAttribute("aria-modal", "true");
    picker.setAttribute("aria-labelledby", "a2PickerTitle");
    picker.setAttribute("aria-hidden", "true");
    picker.tabIndex = -1;
    picker.innerHTML =
      `<div class="a2-picker-head">` +
      `<div><p class="a2-cart-eyebrow">CHOOSE YOUR OPTION</p><h2 class="a2-picker-title" id="a2PickerTitle"></h2></div>` +
      `<button class="a2-icon-btn" type="button" data-a2-close-picker aria-label="Close options">✕</button>` +
      `</div>` +
      `<div class="a2-picker-body" data-a2-picker-body></div>`;

    toast = document.createElement("div");
    toast.className = "a2-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");

    document.body.append(dock, overlay, drawer, pickerOverlay, picker, toast);

    itemsEl = $("[data-a2-items]", drawer);
    drawerCount = $("[data-a2-drawer-count]", drawer);
    drawerSubtotal = $("[data-a2-drawer-subtotal]", drawer);
    primaryLink = $("[data-a2-whatsapp]", drawer);
    pickerTitle = $("#a2PickerTitle", picker);
    pickerBody = $("[data-a2-picker-body]", picker);
  };

  /* ————————————————————————————— RENDERING ————————————————————————————— */

  const lineHTML = (line) => {
    const item = menu.items[line.itemId];
    const nameHTML = line.variantLabel
      ? `${esc(line.name)} <span class="a2-line-variant">${esc(line.variantLabel)}</span>`
      : esc(line.name);
    return (
      `<article class="a2-line">` +
      thumbHTML(item) +
      `<div class="a2-line-main">` +
      `<div class="a2-line-top">` +
      `<h3 class="a2-line-name">${nameHTML}</h3>` +
      `<button class="a2-line-remove" type="button" data-a2-act="remove" data-a2-item="${esc(line.itemId)}" data-a2-variant="${esc(line.variantId)}" aria-label="Remove ${esc(itemLabel(item, line.variantId))} from cart">REMOVE</button>` +
      `</div>` +
      `<p class="a2-line-unit">${formatINR(line.unitPrice)} each</p>` +
      `<div class="a2-line-bottom">` +
      stepperHTML(item, line.variantId, line.qty) +
      `<span class="a2-line-total">${formatINR(line.lineTotal)}</span>` +
      `</div>` +
      `</div>` +
      `</article>`
    );
  };

  const emptyHTML =
    `<div class="a2-cart-empty">` +
    `<p class="a2-cart-empty-mark" aria-hidden="true">A²</p>` +
    `<h3>Your cart is empty</h3>` +
    `<p>Nothing here yet — add something delicious from the menu and it will show up right here.</p>` +
    `<button class="a2-cart-continue" type="button" data-a2-close-cart>BROWSE THE MENU</button>` +
    `</div>`;

  const renderDock = (snapshot) => {
    if (!dock) return;
    const countEl = $("[data-a2-count]", dock);
    const totalEl = $("[data-a2-subtotal]", dock);
    if (countEl) countEl.textContent = String(snapshot.count);
    if (totalEl) totalEl.textContent = formatINR(snapshot.subtotal);
    dock.classList.toggle("has-items", snapshot.count > 0);
    dock.setAttribute(
      "aria-label",
      `Open cart. ${snapshot.count} item${snapshot.count === 1 ? "" : "s"}, total ${formatINR(snapshot.subtotal)}`
    );
  };

  const renderDrawer = () => {
    if (!drawer) return;
    const snapshot = getCartSnapshot();
    drawer.classList.toggle("is-empty", snapshot.lines.length === 0);
    if (drawerCount) drawerCount.textContent = String(snapshot.count);
    if (drawerSubtotal) drawerSubtotal.textContent = formatINR(snapshot.subtotal);
    if (itemsEl) {
      itemsEl.innerHTML = snapshot.lines.length ? snapshot.lines.map(lineHTML).join("") : emptyHTML;
    }
    if (primaryLink) {
      const url = buildWhatsAppUrl(snapshot);
      if (url) {
        primaryLink.href = url;
        primaryLink.classList.remove("is-disabled");
        primaryLink.removeAttribute("aria-disabled");
        primaryLink.tabIndex = 0;
      } else {
        primaryLink.href = "#";
        primaryLink.classList.add("is-disabled");
        primaryLink.setAttribute("aria-disabled", "true");
        primaryLink.tabIndex = -1;
      }
    }
    renderDock(snapshot);
  };

  const renderPicker = () => {
    if (!pickerOpen || !picker || !pickerItemId) return;
    const item = menu.items[pickerItemId];
    if (!item || !Array.isArray(item.variants) || !item.variants.length) return;
    if (pickerTitle) pickerTitle.textContent = item.name;
    const prices = item.variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const priceLine = min === max ? formatINR(min) : `From ${formatINR(min)}`;
    if (pickerBody) {
      pickerBody.innerHTML =
        `<div class="a2-picker-item">` +
        thumbHTML(item) +
        `<div><p class="a2-picker-item-sub">${priceLine} · Select an option to add to your cart</p></div>` +
        `</div>` +
        `<div class="a2-picker-options">` +
        item.variants
          .map((variant) => {
            const line = findLine(item.id, variant.id);
            const action = line ? stepperHTML(item, variant.id, line.qty) : addButtonHTML(item, variant.id);
            return (
              `<div class="a2-option">` +
              `<span class="a2-option-id"><span class="diet ${esc(variant.diet)}" aria-hidden="true"></span><span>${esc(variant.label)}</span></span>` +
              `<span class="a2-option-price">${formatINR(variant.price)}</span>` +
              action +
              `</div>`
            );
          })
          .join("") +
        `</div>`;
    }
  };

  const render = () => {
    renderRowActions();
    renderDrawer();
    renderPicker();
  };

  /* ————————————————————————————— FOCUS HELPERS ————————————————————————————— */

  const focusablesIn = (root) =>
    $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', root).filter(
      (el) => !el.hasAttribute("hidden") && el.getClientRects().length > 0
    );

  const captureFocus = () => {
    const active = document.activeElement;
    if (!active || typeof active.closest !== "function") return null;
    const row = active.closest("[data-item-id]");
    if (row) {
      return {
        scope: "row",
        row,
        act: active.dataset.a2Act || "",
        item: active.dataset.a2Item || "",
        variant: active.dataset.a2Variant || "",
      };
    }
    if (pickerBody && pickerBody.contains(active)) {
      return {
        scope: "picker",
        act: active.dataset.a2Act || "",
        item: active.dataset.a2Item || "",
        variant: active.dataset.a2Variant || "",
      };
    }
    if (itemsEl && itemsEl.contains(active)) {
      return {
        scope: "drawer",
        act: active.dataset.a2Act || "",
        item: active.dataset.a2Item || "",
        variant: active.dataset.a2Variant || "",
      };
    }
    return null;
  };

  const findAction = (root, snap, fallbackSelector) => {
    if (!root) return null;
    const all = $$("[data-a2-act]", root);
    let el = null;
    if (snap.act && snap.item) {
      el =
        all.find(
          (btn) =>
            (btn.dataset.a2Act || "") === snap.act &&
            (btn.dataset.a2Item || "") === snap.item &&
            (btn.dataset.a2Variant || "") === snap.variant
        ) || null;
    }
    if (!el && snap.item) {
      el =
        all.find(
          (btn) => (btn.dataset.a2Item || "") === snap.item && (btn.dataset.a2Variant || "") === snap.variant
        ) || null;
    }
    if (!el && snap.item) el = all.find((btn) => (btn.dataset.a2Item || "") === snap.item) || null;
    if (!el) el = all[0] || null;
    if (!el && fallbackSelector) el = $(fallbackSelector, root);
    return el;
  };

  const restoreFocus = (snap) => {
    if (!snap) return;
    let el = null;
    if (snap.scope === "row") {
      el = findAction(rowActions.get(snap.row), snap);
    } else if (snap.scope === "picker") {
      el = findAction(pickerBody, snap);
    } else if (snap.scope === "drawer") {
      el = findAction(itemsEl, snap);
      if (!el && drawer) {
        el = $(".a2-cart-primary:not(.is-disabled)", drawer) || $(".a2-icon-btn", drawer);
      }
    }
    if (el && typeof el.focus === "function") el.focus({ preventScroll: true });
  };

  /* ————————————————————————————— OPEN / CLOSE ————————————————————————————— */

  const syncToastLayer = () => {
    if (toast) toast.classList.toggle("is-over-modal", drawerOpen || pickerOpen);
  };

  const openDrawer = (trigger) => {
    if (!drawer) return;
    if (pickerOpen) closePicker(false);
    lastFocus = trigger || document.activeElement;
    drawerOpen = true;
    syncToastLayer();
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    window.requestAnimationFrame(() => {
      const closeBtn = $(".a2-icon-btn", drawer);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  };

  const closeDrawer = () => {
    if (!drawer || !drawerOpen) return;
    drawerOpen = false;
    syncToastLayer();
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    if (!pickerOpen) document.body.classList.remove("locked");
    const target = lastFocus;
    lastFocus = null;
    if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
  };

  const openPicker = (itemId, trigger) => {
    const item = menu.items[itemId];
    if (!picker || !item || !Array.isArray(item.variants) || item.variants.length < 2) return;
    if (drawerOpen) closeDrawer();
    pickerItemId = itemId;
    pickerOpen = true;
    syncToastLayer();
    pickerLastRow = trigger && typeof trigger.closest === "function" ? trigger.closest("[data-item-id]") : null;
    pickerOverlay.classList.add("is-open");
    pickerOverlay.setAttribute("aria-hidden", "false");
    picker.classList.add("is-open");
    picker.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    renderPicker();
    window.requestAnimationFrame(() => {
      const closeBtn = $(".a2-icon-btn", picker);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  };

  const closePicker = (restore = true) => {
    if (!picker || !pickerOpen) return;
    const row = pickerLastRow;
    pickerOpen = false;
    syncToastLayer();
    pickerItemId = null;
    pickerLastRow = null;
    picker.classList.remove("is-open");
    picker.setAttribute("aria-hidden", "true");
    pickerOverlay.classList.remove("is-open");
    pickerOverlay.setAttribute("aria-hidden", "true");
    if (!drawerOpen) document.body.classList.remove("locked");
    if (restore && row) {
      const action = rowActions.get(row);
      const btn = action ? $("[data-a2-act]", action) : null;
      if (btn) btn.focus({ preventScroll: true });
    }
  };

  /* ————————————————————————————— EVENTS ————————————————————————————— */

  const onReady = () => {
    lines = load();
    decorateRows();
    buildChrome();
    persist();
    render();

    document.addEventListener(
      "error",
      (event) => {
        const img = event.target;
        if (!img || img.tagName !== "IMG") return;
        const thumb = img.closest ? img.closest(".a2-thumb") : null;
        if (thumb) thumb.classList.add("is-fallback");
      },
      true
    );

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      if (target.closest("[data-a2-whatsapp]")) {
        if (target.closest("[data-a2-whatsapp]").classList.contains("is-disabled")) event.preventDefault();
        return;
      }

      const openBtn = target.closest("[data-a2-open-cart]");
      if (openBtn) {
        event.preventDefault();
        openDrawer(openBtn);
        return;
      }

      if (target.closest("[data-a2-close-cart]")) {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (target.closest("[data-a2-close-picker]")) {
        event.preventDefault();
        closePicker();
        return;
      }

      const action = target.closest("[data-a2-act]");
      if (!action) return;
      const act = action.dataset.a2Act || "";
      const itemId = action.dataset.a2Item || "";
      const variantId = action.dataset.a2Variant || "";

      if (act === "open") {
        event.preventDefault();
        openPicker(itemId, action);
        return;
      }
      if (act !== "add" && act !== "inc" && act !== "dec" && act !== "remove") return;

      event.preventDefault();
      const snap = captureFocus();
      if (act === "add") add(itemId, variantId);
      else if (act === "inc") increase(itemId, variantId);
      else if (act === "dec") decrease(itemId, variantId);
      else removeAt(itemId, variantId);
      restoreFocus(snap);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (pickerOpen) {
          event.preventDefault();
          closePicker();
          return;
        }
        if (drawerOpen) {
          event.preventDefault();
          closeDrawer();
          return;
        }
      }
      if (event.key === "Tab") {
        const activeRoot = pickerOpen ? picker : drawerOpen ? drawer : null;
        if (!activeRoot) return;
        const focusables = focusablesIn(activeRoot);
        if (!focusables.length) {
          event.preventDefault();
          activeRoot.focus({ preventScroll: true });
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey) {
          if (active === first || !activeRoot.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !activeRoot.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      const snap = captureFocus();
      lines = load();
      render();
      restoreFocus(snap);
    });
  };

  window.A2Cart = {
    storageKey: STORAGE_KEY,
    add,
    increase,
    decrease,
    remove: removeAt,
    clear,
    refresh: render,
    getSnapshot: getCartSnapshot,
    getCount,
    getSubtotal,
    formatINR,
    buildWhatsAppMessage,
    buildWhatsAppUrl,
    open: () => openDrawer(dock),
    close: closeDrawer,
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady);
  else onReady();
})();
