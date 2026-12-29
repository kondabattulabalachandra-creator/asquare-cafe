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
          return variants.length > 1 ? `<span>${label} ${formatINR(v.price)}</span>` : `<span>${label}</span>`;
        })
        .join("");
      const note = item.note ? `<small>${esc(item.note)}</small>` : "";
      return (
        `<div class="menu-variant-row" data-item-id="${esc(item.id)}">` +
        `<div class="menu-variant-name"><span class="diet ${esc(item.diet)}" aria-hidden="true"></span><h4>${esc(item.name)}${note}</h4></div>` +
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
      `<div class="menu-group">` +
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
  // appended automatically at the end of the menu so new sections still show.
  const extraSections = sectionConfigs.filter((section) => !knownSections.has(section.id));
  extraSections.forEach((section) => {
    if (!items.some((item) => item.section === section.id)) return;
    const host = document.querySelector("#menuSections") || document.querySelector("#main") || document.body;
    const wrapper = document.createElement("section");
    wrapper.className = "cm-section";
    wrapper.id = section.id;
    wrapper.innerHTML =
      `<header class="cm-section-head"><h2>${esc(section.name || section.id)}</h2></header>` +
      `<div class="menu-lists cm-groups" data-menu-section="${esc(section.id)}"></div>`;
    host.appendChild(wrapper);
    renderSection(wrapper.querySelector("[data-menu-section]"), section);

    const nav = document.querySelector("[data-menu-nav]");
    if (nav) {
      const link = document.createElement("a");
      link.href = `#${section.id}`;
      link.textContent = section.name || section.id;
      nav.appendChild(link);
    }
  });

  // Highlight the category currently in view in the sticky category bar.
  const nav = document.querySelector("[data-menu-nav]");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const targets = links
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  let activeId = "";
  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    let activeLink = null;
    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
        activeLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });
    // Keep the active pill visible on narrow screens without scrolling the page.
    if (activeLink && nav.scrollWidth > nav.clientWidth) {
      const targetLeft = activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2;
      const maxLeft = nav.scrollWidth - nav.clientWidth;
      const left = Math.max(0, Math.min(maxLeft, targetLeft));
      if (typeof nav.scrollTo === "function") nav.scrollTo({ left, behavior: "smooth" });
      else nav.scrollLeft = left;
    }
  };

  if ("IntersectionObserver" in window && targets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-22% 0px -68% 0px", threshold: 0 }
    );
    targets.forEach((target) => observer.observe(target));
  }
  if (targets.length) setActive(targets[0].id);
})();
