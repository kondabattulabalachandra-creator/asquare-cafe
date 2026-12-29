/* ==========================================================================
   A² CAFÉ — Checkout logic
   --------------------------------------------------------------------------
   • Reads the order from window.A2Cart (which is backed by menu-data.js).
   • Prices and line totals are always recalculated from the current menu, so
     price edits or deleted items in menu-data.js reflect here automatically.
   • Validates customer details, then opens WhatsApp with a pre-filled order.
     The order is only confirmed once the customer presses Send in WhatsApp.
   ========================================================================== */

(() => {
  "use strict";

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

  const menu = window.A2_MENU || {};
  const cart = window.A2Cart;
  const STORAGE_KEY = (cart && cart.storageKey) || "a2_cart_v1";

  const formatINR =
    cart && typeof cart.formatINR === "function"
      ? cart.formatINR
      : (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const WHATSAPP = String(menu.whatsapp || "918143078777").replace(/\D/g, "");

  const getSnapshot = () => {
    if (cart && typeof cart.getSnapshot === "function") return cart.getSnapshot();
    return { lines: [], count: 0, subtotal: 0 };
  };

  /* ————————————————————————— ORDER SUMMARY ————————————————————————— */

  const summaryEl = $("[data-co-summary]");
  const countEl = $("[data-co-count]");

  const summaryLineHTML = (line) => {
    const nameHTML = line.variantLabel
      ? `${esc(line.name)} <span class="co-sline-variant">${esc(line.variantLabel)}</span>`
      : esc(line.name);
    return (
      `<article class="co-sline">` +
      `<span class="co-thumb" aria-hidden="true"><img src="${esc(line.image)}" alt="" width="48" height="48" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>` +
      `<div class="co-sline-main">` +
      `<h3 class="co-sline-name">${nameHTML}</h3>` +
      `<p class="co-sline-meta">${line.qty} × ${formatINR(line.unitPrice)}</p>` +
      `</div>` +
      `<span class="co-sline-total">${formatINR(line.lineTotal)}</span>` +
      `</article>`
    );
  };

  const emptySummaryHTML =
    `<div class="co-summary-empty">` +
    `<span class="co-empty-mark" aria-hidden="true">A²</span>` +
    `<h3>Your cart is empty</h3>` +
    `<p>Add something delicious from the menu, then come back here to check out.</p>` +
    `<a class="co-empty-link" href="menu.html">BROWSE THE MENU</a>` +
    `</div>`;

  const renderSummary = () => {
    const snapshot = getSnapshot();
    if (countEl) {
      countEl.textContent = String(snapshot.count);
      countEl.setAttribute("aria-label", `${snapshot.count} item${snapshot.count === 1 ? "" : "s"} in cart`);
    }
    if (!summaryEl) return;

    if (!snapshot.lines.length) {
      summaryEl.innerHTML = emptySummaryHTML;
      return;
    }

    summaryEl.innerHTML =
      `<div class="co-summary-items">${snapshot.lines.map(summaryLineHTML).join("")}</div>` +
      `<div class="co-summary-foot">` +
      `<div class="co-summary-total"><span>TOTAL ORDER AMOUNT</span><strong data-co-total>${formatINR(snapshot.subtotal)}</strong></div>` +
      `<p class="co-summary-note">${snapshot.count} item${snapshot.count === 1 ? "" : "s"} · Prices as listed at A² Café. Delivery or dine-in details are confirmed with the café.</p>` +
      `</div>` +
      `<a class="co-summary-edit" href="menu.html">EDIT CART IN MENU <span aria-hidden="true">→</span></a>`;
  };

  /* ————————————————————————— FORM ————————————————————————— */

  const form = $("#checkoutForm");
  const nameInput = $("#coName", form || document);
  const phoneInput = $("#coPhone", form || document);
  const notesInput = $("#coNotes", form || document);
  const addressField = $("[data-co-address-field]", form || document);
  const addressInput = $("#coAddress", form || document);
  const typeInputs = $$('input[name="orderType"]', form || document);
  const statusEl = $("[data-co-status]", form || document);

  const fields = form
    ? {
        name: { input: nameInput, error: $("#coNameError", form) },
        orderType: { inputs: typeInputs, error: $("#coOrderTypeError", form) },
        phone: { input: phoneInput, error: $("#coPhoneError", form) },
        address: { input: addressInput, error: $("#coAddressError", form) },
      }
    : {};

  const MESSAGES = {
    nameEmpty: "Please enter your name.",
    nameShort: "Please enter at least 2 characters.",
    orderType: "Please choose Home Delivery or Eat at Restaurant.",
    phone: "Please enter a valid 10-digit mobile number.",
    addressEmpty: "Please enter your delivery address.",
    addressShort: "Please enter your full address — house/flat, street and area.",
  };

  const normalizePhoneDigits = (raw) => {
    let digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    return digits;
  };

  const selectedOrderType = () => (typeInputs.find((el) => el.checked) || {}).value || "";

  const validateName = () => {
    const value = nameInput ? nameInput.value.trim() : "";
    if (!value) return MESSAGES.nameEmpty;
    if (value.length < 2) return MESSAGES.nameShort;
    return "";
  };

  const validateOrderType = () => (typeInputs.some((el) => el.checked) ? "" : MESSAGES.orderType);

  const validatePhone = () =>
    /^[6-9]\d{9}$/.test(normalizePhoneDigits(phoneInput ? phoneInput.value : "")) ? "" : MESSAGES.phone;

  const validateAddress = () => {
    if (selectedOrderType() !== "delivery") return "";
    const value = addressInput ? addressInput.value.trim().replace(/\s+/g, " ") : "";
    if (!value) return MESSAGES.addressEmpty;
    if (value.length < 10) return MESSAGES.addressShort;
    return "";
  };

  const validators = {
    name: validateName,
    orderType: validateOrderType,
    phone: validatePhone,
    address: validateAddress,
  };

  const setFieldError = (key, message) => {
    const field = fields[key];
    if (!field) return;
    if (field.error) {
      field.error.textContent = message || "";
      field.error.hidden = !message;
    }
    const controls = field.inputs || [field.input];
    controls.forEach((control) => {
      if (!control) return;
      if (message) control.setAttribute("aria-invalid", "true");
      else control.removeAttribute("aria-invalid");
    });
  };

  const setStatus = (message, tone = "") => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `co-status${tone ? ` ${tone}` : ""}`;
  };

  const syncAddressField = () => {
    if (!addressField || !addressInput) return;
    const isDelivery = selectedOrderType() === "delivery";
    addressField.hidden = !isDelivery;
    addressInput.required = isDelivery;
    if (!isDelivery) setFieldError("address", "");
  };

  /* ————————————————————————— WHATSAPP HAND-OFF PANEL ————————————————————————— */

  const waPanel = $("[data-co-wa-panel]");
  const waKicker = $("[data-co-wa-kicker]", waPanel || document);
  const waTitle = $("[data-co-wa-title]", waPanel || document);
  const waText = $("[data-co-wa-text]", waPanel || document);
  const waLink = $("[data-co-wa-link]", waPanel || document);
  const waLinkLabel = $("[data-co-wa-link-label]", waPanel || document);

  const hideWaPanel = () => {
    if (!waPanel) return;
    waPanel.hidden = true;
    waPanel.classList.remove("is-blocked", "is-opened");
    if (waLink) waLink.href = "#";
  };

  const showWaPanel = ({ url, opened }) => {
    if (!waPanel) return;
    if (waLink) waLink.href = url;
    waPanel.classList.toggle("is-opened", opened);
    waPanel.classList.toggle("is-blocked", !opened);
    if (waKicker) waKicker.textContent = opened ? "WHATSAPP OPENED" : "WHATSAPP DIDN’T OPEN";
    if (waTitle) waTitle.textContent = opened ? "ONE LAST STEP" : "TAP TO OPEN WHATSAPP";
    if (waText) {
      waText.textContent = opened
        ? "We’ve opened WhatsApp in a new tab with your order pre-filled. Your order isn’t placed yet — go to WhatsApp and press Send to complete it."
        : "Your browser didn’t let WhatsApp open automatically. Tap the button below to open WhatsApp with your order pre-filled, then press Send to complete it.";
    }
    if (waLinkLabel) waLinkLabel.textContent = opened ? "OPEN WHATSAPP AGAIN" : "OPEN WHATSAPP";
    waPanel.hidden = false;
    if (typeof waPanel.focus === "function") waPanel.focus({ preventScroll: true });
    if (typeof waPanel.scrollIntoView === "function") waPanel.scrollIntoView({ block: "nearest" });
  };

  const clearStaleOffer = () => {
    if (waPanel && !waPanel.hidden) {
      hideWaPanel();
      setStatus("");
    }
  };

  /* ————————————————————————— WHATSAPP ORDER MESSAGE ————————————————————————— */

  const orderTypeLabel = (value) =>
    value === "delivery" ? "Home Delivery" : value === "dine-in" ? "Eat at Restaurant (Dine-in)" : "";

  const buildWhatsAppMessage = (snapshot, details) => {
    const rows = snapshot.lines.map((line) => {
      const name = line.variantLabel ? `${line.name} (${line.variantLabel})` : line.name;
      return `• ${line.qty} × ${name} — ${formatINR(line.lineTotal)}`;
    });
    const messageLines = [
      "Hi A² Café, I'd like to place an order:",
      "",
      "*CUSTOMER DETAILS*",
      `Name: ${details.name}`,
      `Phone: +91 ${details.phone}`,
      `Order type: ${details.orderTypeLabel}`,
    ];
    if (details.orderType === "delivery" && details.address) {
      messageLines.push(`Delivery address: ${details.address}`);
    }
    messageLines.push(
      "",
      "*ORDER*",
      ...rows,
      "",
      `Total order amount: ${formatINR(snapshot.subtotal)}`
    );
    if (details.instructions) {
      messageLines.push("", "*Special instructions*", details.instructions);
    }
    return messageLines.join("\n");
  };

  const buildWhatsAppUrl = (snapshot, details) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildWhatsAppMessage(snapshot, details))}`;

  /* ————————————————————————— FORM EVENTS ————————————————————————— */

  const initForm = () => {
    if (!form) return;

    syncAddressField();

    if (nameInput) {
      nameInput.addEventListener("blur", () => setFieldError("name", validateName()));
      nameInput.addEventListener("input", () => {
        if (nameInput.getAttribute("aria-invalid") === "true") setFieldError("name", validateName());
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener("blur", () => setFieldError("phone", validatePhone()));
      phoneInput.addEventListener("input", () => {
        if (phoneInput.getAttribute("aria-invalid") === "true") setFieldError("phone", validatePhone());
      });
    }

    if (addressInput) {
      addressInput.addEventListener("blur", () => {
        if (selectedOrderType() === "delivery") setFieldError("address", validateAddress());
      });
      addressInput.addEventListener("input", () => {
        if (addressInput.getAttribute("aria-invalid") === "true") setFieldError("address", validateAddress());
      });
    }

    typeInputs.forEach((input) =>
      input.addEventListener("change", () => {
        setFieldError("orderType", validateOrderType());
        syncAddressField();
      })
    );

    form.addEventListener("input", clearStaleOffer);
    form.addEventListener("change", clearStaleOffer);

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      ["name", "orderType", "phone", "address"].forEach((key) => {
        const message = validators[key]();
        setFieldError(key, message);
        if (message && !firstInvalid) firstInvalid = key;
      });

      if (firstInvalid) {
        hideWaPanel();
        const field = fields[firstInvalid];
        const target = field.input || (field.inputs && field.inputs[0]);
        if (target && typeof target.focus === "function") target.focus();
        setStatus("Please check the highlighted fields above.", "is-warn");
        return;
      }

      const snapshot = getSnapshot();
      if (!snapshot.lines.length) {
        hideWaPanel();
        setStatus("Your cart is empty — add something from the menu before placing an order.", "is-warn");
        return;
      }

      const type = selectedOrderType();
      const details = {
        name: nameInput.value.trim().replace(/\s+/g, " "),
        orderType: type,
        orderTypeLabel: orderTypeLabel(type),
        phone: normalizePhoneDigits(phoneInput.value),
        address: type === "delivery" && addressInput ? addressInput.value.trim() : "",
        instructions: notesInput ? notesInput.value.trim() : "",
      };

      const url = buildWhatsAppUrl(snapshot, details);

      let opened = null;
      try {
        opened = window.open(url, "_blank");
      } catch (err) {
        opened = null;
      }
      if (opened) {
        try {
          opened.opener = null;
        } catch (err) {
          /* cross-origin opener cleanup is best effort */
        }
      }

      const didOpen = Boolean(opened);
      showWaPanel({ url, opened: didOpen });

      if (didOpen) {
        setStatus(
          "WhatsApp opened in a new tab with your order pre-filled. Your order is not confirmed until you press Send in WhatsApp.",
          "is-info"
        );
      } else {
        setStatus(
          "WhatsApp didn’t open automatically, so your order has not been sent. Use the WhatsApp button below, then press Send to complete your order.",
          "is-warn"
        );
      }
    });
  };

  /* ————————————————————————— INIT ————————————————————————— */

  const init = () => {
    renderSummary();
    initForm();

    document.addEventListener(
      "error",
      (event) => {
        const img = event.target;
        if (!img || img.tagName !== "IMG") return;
        const thumb = img.closest ? img.closest(".co-thumb") : null;
        if (thumb) thumb.classList.add("is-fallback");
      },
      true
    );

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      renderSummary();
      clearStaleOffer();
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
