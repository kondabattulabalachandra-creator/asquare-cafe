/* ==========================================================================
   A² CAFÉ — Checkout page
   - Renders the order summary from the cart stored by cart.js (localStorage).
   - Validates the customer details form in the browser.
   - Order submission is intentionally NOT implemented yet: no data leaves
     this page and no network request is made.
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

  const cart = window.A2Cart;
  const formatINR = (amount) =>
    cart && typeof cart.formatINR === "function"
      ? cart.formatINR(amount)
      : `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  const STORAGE_KEY = (cart && cart.storageKey) || "a2_cart_v1";

  const getSnapshot = () => {
    if (cart && typeof cart.getSnapshot === "function") return cart.getSnapshot();
    return { lines: [], count: 0, subtotal: 0 };
  };

  /* ————————————————————————————— ORDER SUMMARY ————————————————————————————— */

  const summaryEl = $("[data-co-summary]");
  const countEl = $("[data-co-count]");

  const thumbHTML = (line) =>
    `<span class="co-thumb" aria-hidden="true"><img src="${esc(line.image)}" alt="" width="48" height="48" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`;

  const summaryLineHTML = (line) => {
    const nameHTML = line.variantLabel
      ? `${esc(line.name)} <span class="co-sline-variant">${esc(line.variantLabel)}</span>`
      : esc(line.name);
    return (
      `<article class="co-sline">` +
      thumbHTML(line) +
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

  /* ————————————————————————————— CHECKOUT FORM ————————————————————————————— */

  const form = $("#checkoutForm");
  const nameInput = $("#coName", form);
  const phoneInput = $("#coPhone", form);
  const typeInputs = $$('input[name="orderType"]', form);
  const statusEl = $("[data-co-status]", form);

  const fields = {
    name: { input: nameInput, error: $("#coNameError", form) },
    orderType: { inputs: typeInputs, error: $("#coOrderTypeError", form) },
    phone: { input: phoneInput, error: $("#coPhoneError", form) },
  };

  const MESSAGES = {
    nameEmpty: "Please enter your name.",
    nameShort: "Please enter at least 2 characters.",
    orderType: "Please choose Home Delivery or Eat at Restaurant.",
    phone: "Please enter a valid 10-digit mobile number.",
  };

  const validateName = () => {
    const value = nameInput.value.trim();
    if (!value) return MESSAGES.nameEmpty;
    if (value.length < 2) return MESSAGES.nameShort;
    return "";
  };

  const validateOrderType = () => (typeInputs.some((el) => el.checked) ? "" : MESSAGES.orderType);

  const validatePhone = () => {
    let digits = phoneInput.value.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits) ? "" : MESSAGES.phone;
  };

  const validators = {
    name: validateName,
    orderType: validateOrderType,
    phone: validatePhone,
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

  const initForm = () => {
    if (!form) return;

    nameInput.addEventListener("blur", () => setFieldError("name", validateName()));
    nameInput.addEventListener("input", () => {
      if (nameInput.getAttribute("aria-invalid") === "true") setFieldError("name", validateName());
    });

    phoneInput.addEventListener("blur", () => setFieldError("phone", validatePhone()));
    phoneInput.addEventListener("input", () => {
      if (phoneInput.getAttribute("aria-invalid") === "true") setFieldError("phone", validatePhone());
    });

    typeInputs.forEach((input) =>
      input.addEventListener("change", () => setFieldError("orderType", validateOrderType()))
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      ["name", "orderType", "phone"].forEach((key) => {
        const message = validators[key]();
        setFieldError(key, message);
        if (message && !firstInvalid) firstInvalid = key;
      });

      if (firstInvalid) {
        const field = fields[firstInvalid];
        const target = field.input || (field.inputs && field.inputs[0]);
        if (target && typeof target.focus === "function") target.focus();
        setStatus("Please check the highlighted fields above.", "is-warn");
        return;
      }

      const snapshot = getSnapshot();
      if (!snapshot.lines.length) {
        setStatus("Your cart is empty — add something from the menu before placing an order.", "is-warn");
        return;
      }

      /* Order submission is intentionally not implemented yet. */
      setStatus("Your details look good. Order submission isn’t enabled yet, so nothing has been sent.", "is-info");
    });
  };

  /* ————————————————————————————— INIT ————————————————————————————— */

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
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
