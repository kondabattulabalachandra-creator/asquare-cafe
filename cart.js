/* ==========================================================================
   A² CAFÉ — Cart logic
   --------------------------------------------------------------------------
   Design rules:
   • localStorage stores ONLY { itemId, variantId, qty }. Prices, names and
     availability always come from menu-data.js, so changing a price or
     deleting an item there updates every saved cart/checkout automatically.
   • Items/variants that no longer exist in menu-data.js are dropped on load.
   • The same module runs on the checkout page (body[data-a2-cart-ui="off"])
     without building the drawer UI, exposing window.A2Cart for checkout.js.
   ========================================================================== */

(() => {
  "use strict";

  const menu = window.A2_MENU;
  if (!menu || !menu.items) return;

  const STORAGE_KEY = "a2_cart_v1";
  const MAX_QTY = Math.max(1, Math.floor(Number(menu.maxQtyPerLine)) || 20);
  const WHATSAPP = String(menu.whatsapp || "918143078777").replace(/\D/g, "");
  const UI_ENABLED = document.body.dataset.a2CartUi !== "off";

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

  const formatINR =
    typeof menu.formatINR === "function"
      ? menu.formatINR
      : (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  /* ————————————————————————— MENU ACCESS (single source of truth) ————————————————————————— */

  const getItem = (itemId) =>
    typeof menu.getItem === "function" ? menu.getItem(itemId) : (menu.items && menu.items[itemId]) || null;

  const getVariants = (item) => (item && Array.isArray(item.variants) ? item.variants : []);

  const findVariant = (item, variantId) =>
    getVariants(item).find((variant) => variant.id === variantId) || null;

  // Returns the canonical variantId for (item, requestedId):
  //  - "" when the item has no variants
  //  - the single variant's id when the item has exactly one variant
  //  - requestedId if valid; otherwise null (unknown / requires choice)
  const normalizeVariantId = (item, variantId = "") => {
    const variants = getVariants(item);
    if (!variants.length) return "";
    if (variantId && variants.some((variant) => variant.id === variantId)) return variantId;
    if (!variantId && variants.length === 1) return variants[0].id;
    return null;
  };

  const priceOf = (item, variant) => {
    const price = Number(variant ? variant.price : item.price);
    return Number.isFinite(price) && price >= 0 ? price : null;
  };

  const labelOf = (item, variant) => (variant ? `${item.name} (${variant.label})` : item.name);

  /* ————————————————————————— CART STATE ————————————————————————— */

  let lines = []; // [{ itemId, variantId, qty }]

  const keyOf = (itemId, variantId = "") => `${itemId}::${variantId || ""}`;

  const findLine = (itemId, variantId = "") =>
    lines.find((line) => line.itemId === itemId && (line.variantId || "") === (variantId || ""));

  const resolveLine = (line) => {
    const item = getItem(line.itemId);
    if (!item) return null;

    const variantId = normalizeVariantId(item, line.variantId || "");
    if (variantId === null) return null;
    if (variantId !== (line.variantId || "")) return null;

    const variant = variantId ? findVariant(item, variantId) : null;
    const unitPrice = priceOf(item, variant);
    if (unitPrice === null) return null;

    return {
      key: keyOf(item.id, variantId),
      itemId: item.id,
      variantId,
      qty: line.qty,
      item,
      variant,
      name: item.name,
      variantLabel: variant ? variant.label : "",
      unitPrice,
      lineTotal: unitPrice * line.qty,
      image: item.image,
    };
  };

  const getResolvedLines = () => lines.map(resolveLine).filter(Boolean);

  const getCount = () => getResolvedLines().reduce((sum, line) => sum + line.qty, 0);

  const getSubtotal = () => getResolvedLines().reduce((sum, line) => sum + line.lineTotal, 0);

  const getCartSnapshot = () => {
    const resolved = getResolvedLines();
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
        image: line.image,
      })),
      count: resolved.reduce((sum, line) => sum + line.qty, 0),
      subtotal: resolved.reduce((sum, line) => sum + line.lineTotal, 0),
    };
  };

  /* ————————————————————————— STORAGE ————————————————————————— */

  const sanitizeQty = (value) => {
    const qty = Math.floor(Number(value));
    if (!Number.isFinite(qty) || qty < 1) return 0;
    return Math.min(MAX_QTY, qty);
  };

  // Reads saved lines and reconciles them against the current menu-data.js.
  // Returns { lines, dropped } where `dropped` counts removed/invalid entries.
  const loadLines = () => {
    let raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return { lines: [], dropped: 0 };
    }
    if (!raw) return { lines: [], dropped: 0 };

    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { lines: [], dropped: 0 };
    }

    const saved = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.lines) ? parsed.lines : [];
    const merged = new Map();
    let dropped = 0;

    saved.forEach((entry) => {
      if (!entry || typeof entry.itemId !== "string") {
        dropped += 1;
        return;
      }
      const item = getItem(entry.itemId);
      if (!item) {
        dropped += 1; // item was deleted from menu-data.js
        return;
      }
      const variantId = normalizeVariantId(item, typeof entry.variantId === "string" ? entry.variantId : "");
      if (variantId === null) {
        dropped += 1; // variant was removed or is ambiguous
        return;
      }
      const qty = sanitizeQty(entry.qty);
      if (!qty) {
        dropped += 1;
        return;
      }
      const key = keyOf(item.id, variantId);
      const existing = merged.get(key);
      if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty);
      else merged.set(key, { itemId: item.id, variantId, qty });
    });

    return { lines: Array.from(merged.values()), dropped };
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
      /* Storage unavailable (private mode / quota) — keep cart in memory. */
    }
  };

  /* ————————————————————————— WHATSAPP MESSAGE ————————————————————————— */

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

  /* ————————————————————————— CART ACTIONS ————————————————————————— */

  const add = (itemId, variantId = "", qty = 1) => {
    const item = getItem(itemId);
    if (!item) return false;

    const resolvedVariantId = normalizeVariantId(item, variantId);
    if (resolvedVariantId === null) return false;

    const amount = sanitizeQty(qty) || 1;
    const existing = findLine(item.id, resolvedVariantId);
    if (existing) {
      if (existing.qty >= MAX_QTY) {
        announce(`Maximum ${MAX_QTY} of one item per order`);
        return false;
      }
      existing.qty = Math.min(MAX_QTY, existing.qty + amount);
    } else {
      lines.push({ itemId: item.id, variantId: resolvedVariantId, qty: Math.min(MAX_QTY, amount) });
    }

    const variant = resolvedVariantId ? findVariant(item, resolvedVariantId) : null;
    commit(`${labelOf(item, variant)} added to cart`);
    return true;
  };

  const setQty = (itemId, variantId = "", qty = 1) => {
    const item = getItem(itemId);
    if (!item) return;
    const resolvedVariantId = normalizeVariantId(item, variantId);
    if (resolvedVariantId === null) return;
    const line = findLine(item.id, resolvedVariantId);
    if (!line) return;

    const nextQty = sanitizeQty(qty);
    if (!nextQty) {
      remove(itemId, resolvedVariantId);
      return;
    }
    if (line.qty === nextQty) return;
    line.qty = nextQty;
    commit();
  };

  const increase = (itemId, variantId = "") => {
    const item = getItem(itemId);
    const resolvedVariantId = item ? normalizeVariantId(item, variantId) : null;
    if (resolvedVariantId === null) return;
    const line = findLine(itemId, resolvedVariantId);
    if (!line) return;
    if (line.qty >= MAX_QTY) {
      announce(`Maximum ${MAX_QTY} of one item per order`);
      return;
    }
    line.qty += 1;
    commit();
  };

  const decrease = (itemId, variantId = "") => {
    const item = getItem(itemId);
    const resolvedVariantId = item ? normalizeVariantId(item, variantId) : null;
    if (resolvedVariantId === null) return;
    const line = findLine(itemId, resolvedVariantId);
    if (!line) return;
    if (line.qty <= 1) {
      remove(itemId, resolvedVariantId);
      return;
    }
    line.qty -= 1;
    commit();
  };

  const remove = (itemId, variantId = "") => {
    const item = getItem(itemId);
    const resolvedVariantId = item ? normalizeVariantId(item, variantId) : null;
    if (resolvedVariantId === null) return;
    const before = lines.length;
    lines = lines.filter((line) => !(line.itemId === itemId && (line.variantId || "") === resolvedVariantId));
    if (lines.length === before) return;
    commit("Item removed from cart");
  };

  const clear = () => {
    if (!lines.length) return;
    lines = [];
    commit("Cart cleared");
  };

  /* ————————————————————————— UI STATE ————————————————————————— */

  const rowActions = new Map(); // menu row element -> action container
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
  let toastTimer = 0;

  /* ————————————————————————— MARKUP HELPERS ————————————————————————— */

  const thumbHTML = (image, extraClass = "") =>
    `<span class="a2-thumb ${extraClass}" aria-hidden="true"><img src="${esc(image)}" alt="" width="56" height="56" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;

  const addButtonHTML = (item, variantId = "") =>
    `<button class="a2-add-btn" type="button" data-a2-act="add" data-a2-item="${esc(item.id)}" data-a2-variant="${esc(variantId)}" aria-label="Add ${esc(labelOf(item, variantId ? findVariant(item, variantId) : null))} to cart">ADD</button>`;

  const stepperHTML = (item, variantId = "", qty = 1) => {
    const label = labelOf(item, variantId ? findVariant(item, variantId) : null);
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

  /* ————————————————————————— RENDERING ————————————————————————— */

  const lineHTML = (line) => {
    const item = getItem(line.itemId) || { id: line.itemId, name: line.name, diet: "veg", image: line.image };
    const nameHTML = line.variantLabel
      ? `${esc(line.name)} <span class="a2-line-variant">${esc(line.variantLabel)}</span>`
      : esc(line.name);
    const label = line.variantLabel ? `${line.name} (${line.variantLabel})` : line.name;
    return (
      `<article class="a2-line">` +
      thumbHTML(line.image) +
      `<div class="a2-line-main">` +
      `<div class="a2-line-top">` +
      `<h3 class="a2-line-name">${nameHTML}</h3>` +
      `<button class="a2-line-remove" type="button" data-a2-act="remove" data-a2-item="${esc(line.itemId)}" data-a2-variant="${esc(line.variantId)}" aria-label="Remove ${esc(label)} from cart">REMOVE</button>` +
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

  const renderRowActions = () => {
    rowActions.forEach((actionEl, row) => {
      const item = getItem(row.dataset.itemId);
      if (!item) return;
      const variants = getVariants(item);

      if (variants.length > 1) {
        const count = variants.reduce((sum, variant) => {
          const line = findLine(item.id, variant.id);
          return sum + (line ? line.qty : 0);
        }, 0);
        actionEl.innerHTML = optionsButtonHTML(item, count);
      } else {
        const variantId = variants.length === 1 ? variants[0].id : "";
        const line = findLine(item.id, variantId);
        actionEl.innerHTML = line ? stepperHTML(item, variantId, line.qty) : addButtonHTML(item, variantId);
      }
    });
  };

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
    if (primaryLink) primaryLink.tabIndex = snapshot.lines.length ? 0 : -1;
    renderDock(snapshot);
  };

  const renderPicker = () => {
    if (!pickerOpen || !picker || !pickerItemId) return;
    const item = getItem(pickerItemId);
    const variants = getVariants(item);
    if (!item || variants.length < 2) return;

    if (pickerTitle) pickerTitle.textContent = item.name;
    const prices = variants.map((variant) => variant.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const priceLine = min === max ? formatINR(min) : `From ${formatINR(min)}`;

    if (pickerBody) {
      pickerBody.innerHTML =
        `<div class="a2-picker-item">` +
        thumbHTML(item.image) +
        `<div><p class="a2-picker-item-sub">${priceLine} · Select an option to add to your cart</p></div>` +
        `</div>` +
        `<div class="a2-picker-options">` +
        variants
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
    if (!UI_ENABLED) return;
    renderRowActions();
    renderDrawer();
    renderPicker();
  };

  const announce = (message) => {
    if (!toast || !message) return;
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

  /* ————————————————————————— FOCUS RESTORE ————————————————————————— */

  const captureFocus = () => {
    const active = document.activeElement;
    if (!active || typeof active.closest !== "function") return null;
    if (!active.dataset || !active.dataset.a2Act) return null;
    return {
      act: active.dataset.a2Act || "",
      item: active.dataset.a2Item || "",
      variant: active.dataset.a2Variant || "",
    };
  };

  const restoreFocus = (snap) => {
    if (!snap) return;
    const candidates = $$("[data-a2-act]").filter(
      (el) =>
        (el.dataset.a2Act || "") === snap.act &&
        (el.dataset.a2Item || "") === snap.item &&
        (el.dataset.a2Variant || "") === snap.variant
    );
    const target = candidates.find((el) => el.getClientRects().length > 0);
    if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
  };

  /* ————————————————————————— CHROME CONSTRUCTION ————————————————————————— */

  const decorateRows = () => {
    $$("[data-item-id]").forEach((row) => {
      const item = getItem(row.dataset.itemId);
      if (!item) return;
      row.classList.add("a2-order-row");

      if (!row.querySelector(":scope > .a2-thumb")) {
        const thumb = document.createElement("span");
        thumb.className = "a2-thumb a2-thumb--row";
        thumb.setAttribute("aria-hidden", "true");
        thumb.innerHTML = `<img src="${esc(item.image)}" alt="" width="56" height="56" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
        row.insertBefore(thumb, row.firstChild);
      }

      let action = row.querySelector(":scope > .a2-row-action");
      if (!action) {
        action = document.createElement("span");
        action.className = "a2-row-action";
        row.appendChild(action);
      }
      rowActions.set(row, action);
    });
  };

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
      `<a class="a2-cart-primary" data-a2-checkout href="checkout.html">PROCEED TO CHECKOUT <span aria-hidden="true">→</span></a>` +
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
    primaryLink = $("[data-a2-checkout]", drawer);
    pickerTitle = $("#a2PickerTitle", picker);
    pickerBody = $("[data-a2-picker-body]", picker);
  };

  /* ————————————————————————— MODAL OPEN / CLOSE ————————————————————————— */

  const focusablesIn = (root) =>
    $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', root).filter(
      (el) => !el.hasAttribute("hidden") && el.getClientRects().length > 0
    );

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
    const item = getItem(itemId);
    if (!picker || !item || getVariants(item).length < 2) return;
    if (drawerOpen) closeDrawer();
    pickerItemId = itemId;
    pickerOpen = true;
    lastFocus = trigger || document.activeElement;
    syncToastLayer();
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
    pickerOpen = false;
    syncToastLayer();
    pickerItemId = null;
    picker.classList.remove("is-open");
    picker.setAttribute("aria-hidden", "true");
    pickerOverlay.classList.remove("is-open");
    pickerOverlay.setAttribute("aria-hidden", "true");
    if (!drawerOpen) document.body.classList.remove("locked");
    const target = lastFocus;
    lastFocus = null;
    if (restore && target && typeof target.focus === "function") target.focus({ preventScroll: true });
  };

  /* ————————————————————————— EVENTS / INIT ————————————————————————— */

  const bindUiEvents = () => {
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
      else remove(itemId, variantId);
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
  };

  const onReady = () => {
    const loaded = loadLines();
    lines = loaded.lines;
    persist(); // drop deleted/invalid items from saved cart

    if (!UI_ENABLED) {
      window.addEventListener("storage", (event) => {
        if (event.key !== STORAGE_KEY) return;
        lines = loadLines().lines;
      });
      return;
    }

    decorateRows();
    buildChrome();
    render();
    bindUiEvents();

    if (loaded.dropped > 0) {
      announce("Some unavailable items were removed from your cart");
    }

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      lines = loadLines().lines;
      render();
    });
  };

  window.A2Cart = {
    storageKey: STORAGE_KEY,
    add,
    setQty,
    increase,
    decrease,
    remove,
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
