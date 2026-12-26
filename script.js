/* ==========================================================================
   A² CAFÉ — interactions
   Nav, reveals, signature menu, 360 tour, lightbox, open status
   ========================================================================== */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ————————————————————————————— YEAR ————————————————————————————— */

  $$("#year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ————————————————————————————— HEADER / PROGRESS ————————————————————————————— */

  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 40);
      if (y > 640 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 200) header.classList.remove("is-hidden");
    }
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }
    lastY = y;
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    },
    { passive: true }
  );
  onScroll();

  /* ————————————————————————————— MOBILE NAV ————————————————————————————— */

  const navToggle = $("#navToggle");
  const mobileMenu = $("#mobileMenu");
  let menuOpen = false;

  const setMenu = (open) => {
    menuOpen = open;
    document.body.classList.toggle("nav-open", open);
    document.body.classList.toggle("locked", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    }
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", String(!open));
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => setMenu(!menuOpen));
  }

  if (mobileMenu) {
    $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && menuOpen) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) setMenu(false);
  });

  /* ————————————————————————————— REVEALS ————————————————————————————— */

  const revealEls = $$("[data-reveal]");
  if (revealEls.length) {
    revealEls.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const siblings = $$(":scope > [data-reveal]", parent);
      const index = Math.max(siblings.indexOf(el), 0);
      if (index > 0) el.style.setProperty("--delay", `${Math.min(index * 70, 280)}ms`);
    });

    if ("IntersectionObserver" in window && !reducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ————————————————————————————— HERO PARALLAX ————————————————————————————— */

  const heroMedia = $(".hero-media");
  if (heroMedia && !reducedMotion && window.matchMedia("(min-width: 1025px)").matches) {
    let raf = false;
    window.addEventListener(
      "scroll",
      () => {
        if (raf) return;
        raf = true;
        window.requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.16, 160);
          heroMedia.style.setProperty("--parallax", `${offset}px`);
          raf = false;
        });
      },
      { passive: true }
    );
  }

  /* ————————————————————————————— OPEN STATUS ————————————————————————————— */

  const statusEls = $$("[data-open-status]");
  if (statusEls.length) {
    let now = new Date();
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);
      const hours = Number(parts.find((p) => p.type === "hour")?.value || 0);
      const minutes = Number(parts.find((p) => p.type === "minute")?.value || 0);
      const total = hours * 60 + minutes;
      const opens = 11 * 60;
      const closes = 23 * 60 + 30;
      const open = total >= opens && total < closes;
      const text = open ? "OPEN NOW · UNTIL 11:30 PM" : "CLOSED · OPENS 11 AM";
      statusEls.forEach((el) => {
        el.textContent = text;
      });
      $$(".open-line .status-dot, .hours-line .status-dot").forEach((dot) => {
        dot.classList.toggle("is-closed", !open);
      });
    } catch {
      /* keep the static fallback copy */
    }
  }

  /* ————————————————————————————— SIGNATURE MENU ————————————————————————————— */

  const menuData = {
    "small-plates": {
      title: "SMALL PLATES",
      note: "Bites for the table — made to share, or not.",
      image: "assets/photos/food-chicken.webp",
    },
    pizzas: {
      title: "PIZZAS",
      note: "From the oven — classic combinations and a crust worth finishing.",
      image: "assets/photos/food-pasta-red.webp",
    },
    rice: {
      title: "RICE & NOODLES",
      note: "Wok-tossed comfort, with veg, paneer, egg, chicken or mix.",
      image: "assets/photos/menu-card-rice.webp",
    },
    sandwiches: {
      title: "SANDWICHES",
      note: "Generous filling, good bread — no need for cutlery.",
      image: "assets/photos/food-wrap.webp",
    },
  };

  const items = {
    "small-plates": [
      { name: "Chicken Nuggets", price: "₹349", diet: "nonveg" },
      { name: "Crispy Chicken Strips", price: "₹349", diet: "nonveg" },
      { name: "Chicken Wings / Drums", price: "₹379", diet: "nonveg" },
      { name: "Mexican Cheesy Chicken Fries", price: "₹399", diet: "nonveg" },
      { name: "Chicken Tender", price: "₹399", diet: "nonveg" },
      { name: "Fish & Chips", price: "₹399", diet: "nonveg" },
      { name: "Veg Platter", price: "₹699", diet: "veg" },
    ],
    pizzas: [
      { name: "Margherita Pizza", price: "₹349", diet: "veg" },
      { name: "Onion Mushroom Pizza", price: "₹379", diet: "veg" },
      { name: "Paneer Tikka Pizza", price: "₹399", diet: "veg" },
      { name: "BBQ Chicken Pizza", price: "₹399", diet: "nonveg" },
      { name: "Chicken Pepperoni Pizza", price: "₹449", diet: "nonveg" },
      { name: "Prawn's Pizza", price: "₹449", diet: "nonveg" },
    ],
    rice: [
      { name: "Veg Fried Rice", price: "₹229", diet: "veg" },
      { name: "Schezwan Rice", price: "₹249", diet: "veg" },
      { name: "Hakka Noodles", price: "₹249", diet: "veg" },
      { name: "Schezwan Noodles", price: "₹249", diet: "veg" },
      { name: "Chilli Garlic Noodles", price: "₹279", diet: "veg" },
      { name: "Curd Rice", price: "₹279", diet: "veg" },
      { name: "Chicken Fried Rice", price: "₹299", diet: "nonveg" },
      { name: "Manchurian Gravy", price: "₹279", diet: "veg" },
    ],
    sandwiches: [
      { name: "Veg Club Sandwich", price: "₹279", diet: "veg" },
      { name: "Corn Cheese Sandwich", price: "₹299", diet: "veg" },
      { name: "Egg & Mayo Sandwich", price: "₹299", diet: "egg" },
      { name: "Chicken Club Sandwich", price: "₹349", diet: "nonveg" },
      { name: "Peri Peri Chicken Sandwich", price: "₹349", diet: "nonveg" },
      { name: "BBQ Chicken Sandwich", price: "₹349", diet: "nonveg" },
    ],
  };

  const menuGrid = $("#menuGrid");

  const itemImage = (name, category) => {
    const n = name.toLowerCase();
    if (category === "small-plates") {
      if (n.includes("nugget")) return "assets/photos/food-chicken.webp";
      if (n.includes("strips") || n.includes("tender")) return "assets/photos/food-chicken.webp";
      if (n.includes("wings")) return "assets/photos/food-chicken.webp";
      if (n.includes("fish")) return "assets/photos/food-chicken.webp";
      if (n.includes("fries")) return "assets/photos/food-chicken.webp";
      if (n.includes("platter")) return "assets/photos/food-pasta.webp";
      if (n.includes("egg")) return "assets/photos/food-pasta.webp";
      return "assets/photos/food-chicken.webp";
    }
    if (category === "pizzas") {
      if (n.includes("margherita")) return "assets/photos/food-pasta-red.webp";
      if (n.includes("paneer")) return "assets/photos/food-pasta-red.webp";
      if (n.includes("bbq")) return "assets/photos/food-pasta-red.webp";
      if (n.includes("pepperoni")) return "assets/photos/food-pasta-red.webp";
      if (n.includes("prawn")) return "assets/photos/food-pasta-red.webp";
      if (n.includes("onion") || n.includes("mushroom")) return "assets/photos/food-pasta-red.webp";
      return "assets/photos/menu-card-pizza.webp";
    }
    if (category === "rice") {
      if (n.includes("noodle")) return "assets/photos/food-pasta.webp";
      if (n.includes("rice")) return "assets/photos/menu-card-rice.webp";
      if (n.includes("curd")) return "assets/photos/menu-card-rice.webp";
      if (n.includes("gravy") || n.includes("manchurian")) return "assets/photos/food-pasta.webp";
      return "assets/photos/menu-card-rice.webp";
    }
    if (category === "sandwiches") {
      if (n.includes("club")) return "assets/photos/menu-card-sandwich.webp";
      if (n.includes("egg")) return "assets/photos/menu-card-sandwich.webp";
      if (n.includes("corn")) return "assets/photos/menu-card-sandwich.webp";
      if (n.includes("paneer") || n.includes("tikka")) return "assets/photos/menu-card-sandwich.webp";
      return "assets/photos/menu-card-sandwich.webp";
    }
    return "assets/photos/food-pasta.webp";
  };

  const dietLabel = (d) => (d === "veg" ? "VEG" : d === "egg" ? "EGG" : "NON-VEG");

  const renderAllMenu = () => {
    if (!menuGrid) return;

    const order = ["small-plates", "pizzas", "rice", "sandwiches"];
    const categoryTitles = {
      "small-plates": "SMALL PLATES",
      "pizzas": "PIZZAS",
      "rice": "RICE & NOODLES",
      "sandwiches": "SANDWICHES",
    };

    let html = "";

    order.forEach((key) => {
      const data = menuData[key];
      const list = items[key] || [];
      if (!data || list.length === 0) return;

      html += `
      <div class="menu-category">
        <h3 class="menu-category-title">${categoryTitles[key]}</h3>
        <div class="menu-grid-row">
      `;

      list.forEach((item) => {
        html += `
          <article class="menu-card">
            <div class="menu-card-img">
              <img src="${itemImage(item.name, key)}" alt="${item.name}" width="900" height="900" loading="lazy" decoding="async">
              <span class="menu-card-badge">${dietLabel(item.diet)}</span>
            </div>
            <div class="menu-card-body">
              <span class="menu-card-name">${item.name}</span>
              <div class="menu-card-footer">
                <span class="menu-card-price">${item.price}</span>
                <button class="menu-card-add">+ ADD</button>
              </div>
            </div>
          </article>
        `;
      });

      html += `</div></div>`;
    });

    menuGrid.innerHTML = html;
  };

  renderAllMenu();

  /* ————————————————————————————— 360 TOUR ————————————————————————————— */

  const tourModal = $("#tourModal");
  const panoramaEl = $("#panorama");
  const tourLoading = $("#tourLoading");
  const tourFallback = $("#tourFallback");
  const tourOpeners = $$("[data-open-tour]");
  const tourClosers = $$("[data-close-tour]");
  let viewer = null;
  let lastFocus = null;

  const hasWebGL = () => {
    try {
      const canvas = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    } catch {
      return false;
    }
  };

  const showTourFallback = () => {
    if (tourFallback) tourFallback.hidden = false;
    if (tourLoading) tourLoading.classList.add("is-hidden");
  };

  const initTour = () => {
    if (!panoramaEl || viewer) return;
    if (typeof window.pannellum === "undefined" || !hasWebGL()) {
      showTourFallback();
      return;
    }
    if (tourFallback) tourFallback.hidden = true;
    const hideTourLoading = () => {
      if (tourLoading) tourLoading.classList.add("is-hidden");
      panoramaEl.classList.add("is-ready");
    };
    viewer = window.pannellum.viewer("panorama", {
      type: "equirectangular",
      panorama: "assets/photos/interior-360.webp",
      autoLoad: true,
      autoRotate: -1.6,
      autoRotateInactivityDelay: 2600,
      showControls: false,
      showFullscreenCtrl: false,
      showZoomCtrl: false,
      compass: false,
      hfov: 105,
      minHfov: 55,
      maxHfov: 120,
      friction: 0.18,
      sceneFadeDuration: 900,
      backgroundColor: [5, 5, 5],
      onload: hideTourLoading,
    });
    if (viewer && typeof viewer.on === "function") viewer.on("load", hideTourLoading);
    window.setTimeout(hideTourLoading, 5000);
  };

  const openTour = (e) => {
    if (!tourModal || !panoramaEl) return;
    if (e) lastFocus = e.currentTarget;
    tourModal.classList.add("is-open");
    tourModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    if (tourLoading) tourLoading.classList.remove("is-hidden");
    window.requestAnimationFrame(() => {
      window.setTimeout(initTour, 60);
      const closeBtn = $("[data-close-tour]", tourModal);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  };

  const closeTour = () => {
    if (!tourModal) return;
    tourModal.classList.remove("is-open");
    tourModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    if (viewer) {
      try {
        viewer.destroy();
      } catch {
        /* noop */
      }
      viewer = null;
    }
    if (panoramaEl) {
      $$(".pnlm-container", panoramaEl).forEach((el) => el.remove());
      panoramaEl.classList.remove("is-ready");
    }
    if (tourFallback) tourFallback.hidden = true;
    if (tourLoading) tourLoading.classList.remove("is-hidden");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };

  tourOpeners.forEach((btn) => btn.addEventListener("click", openTour));
  tourClosers.forEach((btn) => btn.addEventListener("click", closeTour));

  if (tourModal) {
    tourModal.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeTour();
    });
  }

  /* ————————————————————————————— BANQUET HALL 360 VIEW ————————————————————————————— */

  const hallTourModal = $("#hallTourModal");
  const hallTourFrame = $("[data-hall-tour-frame]", hallTourModal || document);
  const hallTourOpeners = $$('[data-open-hall-tour]');
  const hallTourClosers = $$('[data-close-hall-tour]');
  let hallTourLastFocus = null;

  const openHallTour = (e) => {
    if (!hallTourModal || !hallTourFrame) return;
    if (e) {
      e.preventDefault();
      hallTourLastFocus = e.currentTarget;
    }
    hallTourModal.classList.add("is-open");
    hallTourModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    if (hallTourFrame.dataset.src) hallTourFrame.src = hallTourFrame.dataset.src;
    window.requestAnimationFrame(() => {
      const closeBtn = $("[data-close-hall-tour]", hallTourModal);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  };

  const closeHallTour = () => {
    if (!hallTourModal) return;
    hallTourModal.classList.remove("is-open");
    hallTourModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    if (hallTourFrame) hallTourFrame.src = "about:blank";
    if (hallTourLastFocus) {
      hallTourLastFocus.focus({ preventScroll: true });
      hallTourLastFocus = null;
    }
  };

  hallTourOpeners.forEach((btn) => btn.addEventListener("click", openHallTour));
  hallTourClosers.forEach((btn) => btn.addEventListener("click", closeHallTour));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && hallTourModal?.classList.contains("is-open")) closeHallTour();
  });

  /* ————————————————————————————— LIGHTBOX ————————————————————————————— */

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");
  const lightboxNote = $("#lightboxNote");
  const lightboxCount = $("#lightboxCount");
  const lightboxItems = $$("[data-lightbox]");
  let lightboxIndex = 0;
  let lightboxLastFocus = null;

  const pad = (n) => String(n).padStart(2, "0");

  const showLightbox = (index) => {
    if (!lightboxItems.length || !lightboxImage) return;
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];
    lightboxImage.src = item.dataset.src;
    lightboxImage.alt = $("img", item)?.alt || item.dataset.caption || "A² Café";
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || "";
    if (lightboxNote) lightboxNote.textContent = item.dataset.note || "";
    if (lightboxCount) lightboxCount.textContent = `${pad(lightboxIndex + 1)} / ${pad(lightboxItems.length)}`;
  };

  const openLightbox = (index, e) => {
    if (!lightbox) return;
    lightboxLastFocus = e ? e.currentTarget : null;
    showLightbox(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    const closeBtn = $("[data-close-lightbox]", lightbox);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    if (lightboxLastFocus) lightboxLastFocus.focus({ preventScroll: true });
  };

  lightboxItems.forEach((item, index) => {
    item.addEventListener("click", (e) => openLightbox(index, e));
  });

  $$("[data-close-lightbox]").forEach((btn) => btn.addEventListener("click", closeLightbox));
  $$("[data-lightbox-prev]").forEach((btn) =>
    btn.addEventListener("click", () => showLightbox(lightboxIndex - 1))
  );
  $$("[data-lightbox-next]").forEach((btn) =>
    btn.addEventListener("click", () => showLightbox(lightboxIndex + 1))
  );

  /* ————————————————————————————— GLOBAL KEYS / SCROLL LOCK ————————————————————————————— */

  document.addEventListener("keydown", (e) => {
    const lightboxOpen = lightbox && lightbox.classList.contains("is-open");
    const tourIsOpen = tourModal && tourModal.classList.contains("is-open");
    if (e.key === "Escape" && lightboxOpen) closeLightbox();
    if (!lightboxOpen) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showLightbox(lightboxIndex - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      showLightbox(lightboxIndex + 1);
    }
    if (e.key === "Tab" && tourIsOpen) return;
  });

  /* Touch swipe for lightbox */
  if (lightbox) {
    let startX = 0;
    lightbox.addEventListener(
      "touchstart",
      (e) => {
        startX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (e) => {
        const delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 48) showLightbox(lightboxIndex + (delta < 0 ? 1 : -1));
      },
      { passive: true }
    );
  }
})();
