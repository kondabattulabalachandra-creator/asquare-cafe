/* ==========================================================================
   A² CAFÉ — Dynamic menu renderer
   Renders the menu rows/groups in menu.html from window.A2_MENU (menu-data.js)
   so adding, deleting or re-pricing an item only requires editing menu-data.js.
   ========================================================================== */

(() => {
  "use strict";

  const menu = window.A2_MENU;
  if (!menu || !menu.items) return;

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  const formatINR = (amount) => {
    if (typeof menu.formatINR === "function") return menu.formatINR(amount);
    const n = Number(amount);
    return `₹${(Number.isFinite(n) ? n : 0).toLocaleString("en-IN")}`;
  };

  const items = Object.values(menu.items);

  const rowHTML = (item) => {
    const variants = Array.isArray(item.variants) && item.variants.length ? item.variants : null;
    if (variants) {
      const price = Math.min(...variants.map((v) => v.price));
      const variantTags = variants
        .map((v) => {
          const label = esc(String(v.label).toUpperCase());
          return variants.length > 1 ? `<span>${label} ${v.price}</span>` : `<span>${label}</span>`;
        })
        .join("");
      return (
        `<div class="menu-variant-row" data-item-id="${esc(item.id)}">` +
        `<div class="menu-variant-name"><span class="diet ${esc(item.diet)}" aria-hidden="true"></span><h4>${esc(item.name)}</h4></div>` +
        `<span class="menu-row-price">${formatINR(price)}</span>` +
        `<div class="menu-variants">${variantTags}</div>` +
        `</div>`
      );
    }

    const note = item.note ? ` <small>${esc(item.note)}</small>` : "";
    return (
      `<div class="menu-row" data-item-id="${esc(item.id)}">` +
      `<div class="menu-row-name"><span class="diet ${esc(item.diet)}" aria-hidden="true"></span><span>${esc(item.name)}${note}</span></div>` +
      `<span class="menu-row-price">${formatINR(item.price)}</span>` +
      `</div>`
    );
  };

  const fallbackNote = (groupItems) => {
    const diets = new Set(groupItems.map((item) => item.diet));
    if (diets.size === 1) {
      const only = groupItems[0].diet;
      return only === "nonveg" ? "NON-VEG" : only === "egg" ? "EGG" : "VEG";
    }
    return "VEG & NON-VEG";
  };

  const sectionConfigs = Array.isArray(menu.sections) ? menu.sections : [];
  const fallbackSection = { id: "menu", name: "MENU", groups: [] };

  const renderSection = (container, section) => {
    const sectionItems = items.filter((item) => item.section === section.id);
    const groupsByName = new Map();
    sectionItems.forEach((item) => {
      const key = item.group || "MENU";
      if (!groupsByName.has(key)) groupsByName.set(key, []);
      groupsByName.get(key).push(item);
    });

    const configs = Array.isArray(section.groups) ? section.groups : [];
    const orderedGroups = [];
    const seen = new Set();
    configs.forEach((config) => {
      const groupItems = groupsByName.get(config.name);
      if (!groupItems || !groupItems.length) return;
      orderedGroups.push({
        name: config.name,
        note: config.note || fallbackNote(groupItems),
        layout: config.layout === "half" ? "half" : "full",
        items: groupItems,
      });
      seen.add(config.name);
    });
    groupsByName.forEach((groupItems, name) => {
      if (seen.has(name)) return;
      orderedGroups.push({ name, note: fallbackNote(groupItems), layout: "full", items: groupItems });
    });

    const groupHTML = (group) =>
      `<div class="menu-group" data-reveal>` +
      `<div class="menu-group-head"><h3>${esc(group.name)}</h3><span>${esc(group.note)}</span></div>` +
      group.items.map(rowHTML).join("") +
      `</div>`;

    let html = "";
    let halfBuffer = [];
    const flushHalves = () => {
      if (!halfBuffer.length) return;
      html += `<div class="menu-two-col">${halfBuffer.join("")}</div>`;
      halfBuffer = [];
    };

    orderedGroups.forEach((group) => {
      if (group.layout === "half") {
        halfBuffer.push(groupHTML(group));
        if (halfBuffer.length === 2) flushHalves();
      } else {
        flushHalves();
        html += groupHTML(group);
      }
    });
    flushHalves();

    container.innerHTML = html;
  };

  const containers = Array.from(document.querySelectorAll("[data-menu-section]"));
  const knownSections = new Set();
  containers.forEach((container) => {
    const sectionId = container.getAttribute("data-menu-section");
    knownSections.add(sectionId);
    const config = sectionConfigs.find((s) => s.id === sectionId) || { ...fallbackSection, id: sectionId };
    renderSection(container, config);
  });

  // Any brand-new section added in menu-data.js (not yet in menu.html) is
  // appended here automatically so new sections still show up on the menu.
  const extraSections = sectionConfigs.filter((section) => !knownSections.has(section.id));
  extraSections.forEach((section) => {
    if (!items.some((item) => item.section === section.id)) return;
    const anchor = document.querySelector("#printed-menu");
    const wrapper = document.createElement("section");
    wrapper.className = "menu-editorial";
    wrapper.id = section.id;
    wrapper.innerHTML =
      `<div class="menu-editorial-head" data-reveal>` +
      `<span class="menu-sec-no">NEW</span>` +
      `<div><p class="eyebrow"><span class="rule"></span> FROM THE MENU</p><h2 class="display-lg">${esc(section.name || section.id)}</h2></div>` +
      `</div>` +
      `<div class="menu-editorial-body"><div class="menu-lists" data-menu-section="${esc(section.id)}"></div></div>`;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrapper, anchor);
    else {
      const main = document.querySelector("#main") || document.body;
      main.appendChild(wrapper);
    }
    renderSection(wrapper.querySelector("[data-menu-section]"), section);
  });
})();
