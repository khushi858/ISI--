/* =========================================================
   India Steel Industries — Site-wide Enhancement Layer (JS)
   v2 — generic, data-attribute driven so it works unmodified
   across every product page.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  initIconSystem();
  initHeroCarousel();
  initTrustCounters();
  initTestimonials();
  initRevealOnScroll();
  initFloatingActions();
  initQuickView();
  initQuickViewPeek();
});

/* ---------------- ICON SYSTEM ----------------
   Swaps the emoji glyphs used across the markup for a
   consistent set of inline SVG line-icons, without touching
   every page's HTML. Matching is by the emoji's own text so
   it's resilient to markup order.
------------------------------------------------------------ */
const ISI_ICONS = {
  shieldCheck:
    '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  truck:
    '<svg viewBox="0 0 24 24"><path d="M2 8h11v8H2z"/><path d="M13 11h4l4 3v2h-8z"/><circle cx="6.5" cy="18" r="1.7"/><circle cx="17" cy="18" r="1.7"/></svg>',
  wrench:
    '<svg viewBox="0 0 24 24"><path d="M20.5 6.5a4.5 4.5 0 0 1-6 4.24L8 17.2a1.8 1.8 0 1 1-2.5-2.5l6.46-6.5A4.5 4.5 0 0 1 18 3.5l-3 3 1.5 1.5 3-3c.4.4.7 1 1 1.5z"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M11 3H4v7l9.5 9.5a2 2 0 0 0 2.83 0L20 16a2 2 0 0 0 0-2.83L11 3z" stroke="none"/><circle cx="8" cy="8" r="1.3" fill="#0a3d66" stroke="none"/></svg>',
  award:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5"/></svg>',
  landmark:
    '<svg viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M4 21V10M9 21V10M15 21V10M20 21V10"/><path d="M2 10l10-6 10 6"/></svg>',
  factory:
    '<svg viewBox="0 0 24 24"><path d="M3 21V11l5 3v-3l5 3V8l6 4v9z"/><path d="M3 21h18"/></svg>',
  globe:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></svg>',
  receipt:
    '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-2.5-1.5L13 21l-2.5-1.5L8 21l-2-1.5V3z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24" stroke="none"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.4-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5.1-.2-.1-1-.4-2-1.2-.7-.6-1.2-1.4-1.4-1.6-.1-.2 0-.3.1-.5l.4-.4c.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.4.1.2 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3z"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  chevronLeft: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  sparkle:
    '<svg viewBox="0 0 24 24" stroke="none"><path fill="currentColor" d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>',
  check:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="none" fill="none"/><path d="M6 12l4 4 8-8"/></svg>',
};

const ISI_EMOJI_MAP = {
  "✅": { icon: ISI_ICONS.shieldCheck },
  "🚚": { icon: ISI_ICONS.truck },
  "🛠️": { icon: ISI_ICONS.wrench },
  "🛠": { icon: ISI_ICONS.wrench },
  "💰": { icon: ISI_ICONS.tag, extraClass: "icon-money" },
  "📜": { icon: ISI_ICONS.award },
  "🏛️": { icon: ISI_ICONS.landmark },
  "🏛": { icon: ISI_ICONS.landmark },
  "🏭": { icon: ISI_ICONS.factory },
  "🌐": { icon: ISI_ICONS.globe },
  "🧾": { icon: ISI_ICONS.receipt },
};

function initIconSystem() {
  document.querySelectorAll(".why-icon, .cert-ico").forEach((el) => {
    const key = (el.textContent || "").trim();
    const match = ISI_EMOJI_MAP[key];
    if (!match) return;
    el.innerHTML = match.icon;
    if (match.extraClass) el.classList.add(match.extraClass);
  });

  const wa = document.querySelector(".float-whatsapp");
  if (wa && !wa.querySelector("svg")) wa.innerHTML = ISI_ICONS.whatsapp;

  const top = document.querySelector(".float-top");
  if (top && !top.querySelector("svg")) top.innerHTML = ISI_ICONS.arrowUp;

  document.querySelectorAll(".new-badge").forEach((badge) => {
    if (badge.querySelector("svg")) return;
    badge.innerHTML = ISI_ICONS.sparkle + " " + badge.textContent;
  });
}

/* ---------------- HERO CAROUSEL ---------------- */
function initHeroCarousel() {
  const hero = document.querySelector(".hero-carousel");
  if (!hero) return;
  const slides = Array.from(hero.querySelectorAll(".hc-slide"));
  const dotsWrap = hero.querySelector(".hc-dots");
  if (!slides.length) return;

  let current = 0;
  let timer = null;
  const INTERVAL = 5500;

  slides.forEach((s, i) => {
    if (dotsWrap) {
      const dot = document.createElement("button");
      dot.className = "hc-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  });

  // slide counter
  let counter = hero.querySelector(".hc-counter");
  if (!counter && slides.length > 1) {
    counter = document.createElement("div");
    counter.className = "hc-counter";
    counter.innerHTML =
      '<span class="hc-counter-current">01</span><span>/ ' +
      String(slides.length).padStart(2, "0") +
      "</span>";
    hero.appendChild(counter);
  }

  function pad(n) {
    return String(n + 1).padStart(2, "0");
  }

  function render(direction) {
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((d, i) => {
        d.classList.toggle("active", i === current);
        d.classList.toggle("done", false);
      });
    }
    if (counter) {
      const cur = counter.querySelector(".hc-counter-current");
      if (cur) cur.textContent = pad(current);
    }
  }

  function goTo(i) {
    current = (i + slides.length) % slides.length;
    render();
    restart();
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  function restart() {
    clearInterval(timer);
    // retrigger the CSS fill animation on the active dot
    if (dotsWrap) {
      const activeDot = dotsWrap.children[current];
      if (activeDot) {
        activeDot.classList.remove("active");
        void activeDot.offsetWidth; // force reflow to restart animation
        activeDot.classList.add("active");
      }
    }
    timer = setInterval(next, INTERVAL);
  }

  const nextBtn = hero.querySelector(".hc-next");
  const prevBtn = hero.querySelector(".hc-prev");
  if (nextBtn && !nextBtn.querySelector("svg"))
    nextBtn.innerHTML = ISI_ICONS.chevronRight;
  if (prevBtn && !prevBtn.querySelector("svg"))
    prevBtn.innerHTML = ISI_ICONS.chevronLeft;
  if (nextBtn) nextBtn.addEventListener("click", next);
  if (prevBtn) prevBtn.addEventListener("click", prev);

  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", restart);

  // keyboard nav when the hero is in view
  document.addEventListener("keydown", (e) => {
    const rect = hero.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  render();
  restart();
}

/* ---------------- ANIMATED STAT COUNTERS ---------------- */
function initTrustCounters() {
  const nums = document.querySelectorAll(".trust-num[data-count]");
  if (!nums.length) return;

  const animate = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffixEl = el.querySelector(".trust-suffix");
    const suffix = suffixEl ? suffixEl.outerHTML : "";
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.innerHTML = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.innerHTML = target + suffix;
    }
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  nums.forEach((n) => observer.observe(n));
}

/* ---------------- TESTIMONIAL ROTATOR ---------------- */
function initTestimonials() {
  const track = document.querySelector(".testi-track");
  if (!track) return;
  const slides = Array.from(track.querySelectorAll(".testi-slide"));
  const dotsWrap = document.querySelector(".testi-dots");
  if (!slides.length) return;

  let current = 0;
  slides.forEach((s, i) => {
    if (dotsWrap) {
      const dot = document.createElement("button");
      dot.className = i === 0 ? "active" : "";
      dot.addEventListener("click", () => show(i));
      dotsWrap.appendChild(dot);
    }
  });

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === current));
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((d, idx) =>
        d.classList.toggle("active", idx === current),
      );
    }
  }

  setInterval(() => show(current + 1), 6000);
}

/* ---------------- REVEAL ON SCROLL (generic) ---------------- */
function initRevealOnScroll() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in");
      });
    },
    { threshold: 0.12 },
  );
  els.forEach((el) => observer.observe(el));
}

/* ---------------- FLOATING ACTIONS ---------------- */
function initFloatingActions() {
  const topBtn = document.querySelector(".float-top");
  if (topBtn) {
    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("show", window.scrollY > 500);
    });
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ---------------- QUICK VIEW "peek" chip on hover ----------------
   Adds a small "Quick View" affordance to any card wired to
   openQuickView(...), without needing per-page markup edits.
------------------------------------------------------------------ */
function initQuickViewPeek() {
  document.querySelectorAll('[onclick*="openQuickView"]').forEach((card) => {
    if (card.querySelector(".qv-peek")) return;
    const chip = document.createElement("span");
    chip.className = "qv-peek";
    chip.innerHTML = ISI_ICONS.eye + " Quick View";
    card.appendChild(chip);
  });
}

/* ---------------- QUICK VIEW MODAL (product detail popup) ----------------
   Expects a global `quickViewData` object defined inline on each page:
   window.quickViewData = {
     "product-key": {
       badge, name, description, images: [url,...],
       specs: [{label, value}, ...],
       tags: [string, ...],           // optional
       features: [string, ...]        // optional
     }
   }
------------------------------------------------------------------------------ */
function initQuickView() {
  if (!document.getElementById("quickViewModal")) return;

  const closeBtn = document.querySelector(".qv-close");
  if (closeBtn && !closeBtn.querySelector("svg"))
    closeBtn.innerHTML = ISI_ICONS.close;

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeQuickView();
    if (e.key === "ArrowRight") qvNextImage();
    if (e.key === "ArrowLeft") qvPrevImage();
  });
}

let qvGalleryIndex = 0;
let qvCurrentImages = [];
let qvCurrentKey = null;

function openQuickView(key) {
  const data = (window.quickViewData || {})[key];
  const overlay = document.getElementById("quickViewModal");
  if (!data || !overlay) return;
  qvCurrentKey = key;

  const badgeEl = document.getElementById("qvBadge");
  badgeEl.innerHTML = ISI_ICONS.sparkle + (data.badge || "New Arrival");
  document.getElementById("qvName").textContent = data.name;
  document.getElementById("qvDesc").textContent = data.description;

  // tag chips (optional)
  let tagsWrap = document.getElementById("qvTags");
  if (!tagsWrap) {
    tagsWrap = document.createElement("div");
    tagsWrap.className = "qv-tags";
    tagsWrap.id = "qvTags";
    document
      .getElementById("qvDesc")
      .insertAdjacentElement("afterend", tagsWrap);
  }
  tagsWrap.innerHTML = "";
  (data.tags || []).forEach((t) => {
    const span = document.createElement("span");
    span.textContent = t;
    tagsWrap.appendChild(span);
  });
  tagsWrap.style.display = (data.tags || []).length ? "flex" : "none";

  // specs
  const specsList = document.getElementById("qvSpecs");
  let specsLabel = document.getElementById("qvSpecsLabel");
  if (!specsLabel) {
    specsLabel = document.createElement("p");
    specsLabel.className = "qv-section-label";
    specsLabel.id = "qvSpecsLabel";
    specsLabel.textContent = "Specifications";
    specsList.insertAdjacentElement("beforebegin", specsLabel);
  }
  specsList.innerHTML = "";
  (data.specs || []).forEach((s) => {
    const li = document.createElement("li");
    li.innerHTML =
      '<span class="qv-spec-label">' +
      s.label +
      '</span><span class="qv-spec-value">' +
      s.value +
      "</span>";
    specsList.appendChild(li);
  });

  // features (optional)
  let featuresLabel = document.getElementById("qvFeaturesLabel");
  let featuresList = document.getElementById("qvFeatures");
  if (!featuresList) {
    featuresLabel = document.createElement("p");
    featuresLabel.className = "qv-section-label";
    featuresLabel.id = "qvFeaturesLabel";
    featuresLabel.textContent = "Key Features";
    featuresList = document.createElement("ul");
    featuresList.className = "qv-features";
    featuresList.id = "qvFeatures";
    const actions = document.querySelector(".qv-actions");
    actions.insertAdjacentElement("beforebegin", featuresLabel);
    actions.insertAdjacentElement("beforebegin", featuresList);
  }
  const feats = data.features || [];
  featuresLabel.style.display = feats.length ? "flex" : "none";
  featuresList.style.display = feats.length ? "flex" : "none";
  featuresList.innerHTML = "";
  feats.forEach((f) => {
    const li = document.createElement("li");
    li.innerHTML = ISI_ICONS.check + "<span>" + f + "</span>";
    featuresList.appendChild(li);
  });

  qvCurrentImages = data.images || [];
  qvGalleryIndex = 0;
  renderQvGallery();

  // optional hand-off to the big detail modal, if this product has one
  let modalBtn = document.getElementById("qvModalBtn");
  if (modalBtn) {
    if (data.modalId && typeof openModal === "function") {
      modalBtn.style.display = "block";
      modalBtn.setAttribute("data-modal-id", data.modalId);
    } else {
      modalBtn.style.display = "none";
      modalBtn.removeAttribute("data-modal-id");
    }
  }

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

/* Hand off from Quick View to the full detail modal (when available) */
function quickViewOpenModal() {
  const modalBtn = document.getElementById("qvModalBtn");
  const modalId = modalBtn && modalBtn.getAttribute("data-modal-id");
  const sourceCard = qvCurrentKey
    ? document.querySelector('.category-item[onclick*="' + qvCurrentKey + '"]')
    : null;
  closeQuickView();
  if (modalId && typeof openModal === "function") {
    openModal(modalId, sourceCard);
  }
}

function ensureQvGalleryChrome() {
  const gallery = document.querySelector(".qv-gallery");
  if (!gallery || gallery.querySelector(".qv-gallery-main")) return;

  const img = document.getElementById("qvGalleryImg");
  const dots = document.getElementById("qvGalleryDots");

  const main = document.createElement("div");
  main.className = "qv-gallery-main";
  img.parentNode.insertBefore(main, img);
  main.appendChild(img);
  main.appendChild(dots);

  const prev = document.createElement("button");
  prev.className = "qv-gnav qv-gprev";
  prev.setAttribute("aria-label", "Previous image");
  prev.innerHTML = ISI_ICONS.chevronLeft;
  prev.addEventListener("click", qvPrevImage);

  const next = document.createElement("button");
  next.className = "qv-gnav qv-gnext";
  next.setAttribute("aria-label", "Next image");
  next.innerHTML = ISI_ICONS.chevronRight;
  next.addEventListener("click", qvNextImage);

  main.appendChild(prev);
  main.appendChild(next);

  const thumbs = document.createElement("div");
  thumbs.className = "qv-gthumbs";
  thumbs.id = "qvGalleryThumbs";
  gallery.appendChild(thumbs);
}

function qvNextImage() {
  if (!qvCurrentImages.length) return;
  qvGalleryIndex = (qvGalleryIndex + 1) % qvCurrentImages.length;
  renderQvGallery();
}
function qvPrevImage() {
  if (!qvCurrentImages.length) return;
  qvGalleryIndex =
    (qvGalleryIndex - 1 + qvCurrentImages.length) % qvCurrentImages.length;
  renderQvGallery();
}

function renderQvGallery() {
  ensureQvGalleryChrome();
  const img = document.getElementById("qvGalleryImg");
  const dotsWrap = document.getElementById("qvGalleryDots");
  const thumbsWrap = document.getElementById("qvGalleryThumbs");
  if (!img || !qvCurrentImages.length) return;
  img.src = qvCurrentImages[qvGalleryIndex];

  const multiple = qvCurrentImages.length > 1;
  document
    .querySelectorAll(".qv-gnav")
    .forEach((b) => (b.style.display = multiple ? "flex" : "none"));

  dotsWrap.innerHTML = "";
  thumbsWrap.innerHTML = "";
  thumbsWrap.style.display = multiple ? "flex" : "none";

  qvCurrentImages.forEach((src, i) => {
    const dot = document.createElement("button");
    dot.className = i === qvGalleryIndex ? "active" : "";
    dot.addEventListener("click", () => {
      qvGalleryIndex = i;
      renderQvGallery();
    });
    dotsWrap.appendChild(dot);

    const thumb = document.createElement("button");
    thumb.className = i === qvGalleryIndex ? "active" : "";
    thumb.innerHTML = '<img src="' + src + '" alt="" />';
    thumb.addEventListener("click", () => {
      qvGalleryIndex = i;
      renderQvGallery();
    });
    thumbsWrap.appendChild(thumb);
  });
}

function closeQuickView() {
  const overlay = document.getElementById("quickViewModal");
  if (!overlay) return;
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

function quickViewInquire() {
  const name = document.getElementById("qvName").textContent;
  closeQuickView();
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href =
      "index.html#contact?product=" + encodeURIComponent(name);
  }
}

/* Close quick view when clicking outside the box */
document.addEventListener("click", function (e) {
  const overlay = document.getElementById("quickViewModal");
  if (overlay && e.target === overlay) closeQuickView();
});

/* ---------------- EXTRA PRODUCT CATALOG ----------------
   Adds 5+ fresh products to every product page, reuses the
   existing quick-view popup, and keeps the image set unique.
--------------------------------------------------------- */
(function () {
  if (window.__isiExtraCatalogReady) return;
  window.__isiExtraCatalogReady = true;

  const PAGE_PRODUCTS = {
    "exportbulk.html": [
      {
        key: "container-lashing-kits",
        name: "Container Lashing Kits",
        badge: "Export Secure",
        category: "Export Packing",
        description: "Heavy-duty lashing and dunnage kits for safe container shipments.",
        tags: ["export", "container", "warehouse"],
        specs: [
          ["Use", "FCL and LCL cargo"],
          ["Contents", "Lashing, blocks, protectors"],
          ["Benefit", "Stops load shifting"],
        ],
      },
      {
        key: "ispm15-wooden-crates",
        name: "ISPM-15 Wooden Crates",
        badge: "Crate Ready",
        category: "Export Packing",
        description: "Heat-treated wooden crates for machinery and fragile goods export.",
        tags: ["wooden", "crate", "export"],
        specs: [
          ["Standard", "ISPM-15"],
          ["Use", "Machinery export"],
          ["Benefit", "Pest-compliant packaging"],
        ],
      },
      {
        key: "steel-skids",
        name: "Steel Skids",
        badge: "Heavy Duty",
        category: "Export Packing",
        description: "Fabricated steel skids for oversized industrial cargo and equipment.",
        tags: ["steel", "skid", "industrial"],
        specs: [
          ["Use", "Heavy cargo handling"],
          ["Finish", "Painted or galvanized"],
          ["Benefit", "Forklift friendly"],
        ],
      },
      {
        key: "vci-shrink-wrap",
        name: "VCI Shrink Wrap Packs",
        badge: "Protection",
        category: "Export Packing",
        description: "VCI wraps and moisture barriers for corrosion-sensitive shipments.",
        tags: ["packaging", "film", "warehouse"],
        specs: [
          ["Use", "Rust prevention"],
          ["Format", "Rolls and bags"],
          ["Benefit", "Transit-safe sealing"],
        ],
      },
      {
        key: "desiccant-barrier-bags",
        name: "Desiccant Barrier Bags",
        badge: "Moisture Safe",
        category: "Export Packing",
        description: "Barrier bags and desiccants for humidity control in export transit.",
        tags: ["cargo", "packaging", "industrial"],
        specs: [
          ["Use", "Humidity control"],
          ["Type", "Barrier bags and desiccants"],
          ["Benefit", "Protects long-haul cargo"],
        ],
      },
    ],
    "fabrication.html": [
      {
        key: "steel-staircases",
        name: "Steel Staircases",
        badge: "Custom Build",
        category: "Fabrication",
        description: "Custom staircases, handrails and landings for industrial access routes.",
        tags: ["fabrication", "stairs", "steel"],
        specs: [
          ["Use", "Access platforms"],
          ["Finish", "Painted or hot dip galvanized"],
          ["Benefit", "Built to drawing"],
        ],
      },
      {
        key: "platform-frames",
        name: "Platform Frames",
        badge: "Turnkey",
        category: "Fabrication",
        description: "Welded platforms and support frames for process and plant equipment.",
        tags: ["structure", "steel", "workshop"],
        specs: [
          ["Use", "Access and support"],
          ["Format", "Modular welded frames"],
          ["Benefit", "Easy site erection"],
        ],
      },
      {
        key: "pipe-support-skids",
        name: "Pipe Support Skids",
        badge: "Shop Fabricated",
        category: "Fabrication",
        description: "Skids and saddles for piping lines, pumps and utility pipe racks.",
        tags: ["pipe", "support", "steel"],
        specs: [
          ["Use", "Pipe and pump support"],
          ["Type", "Skids and saddles"],
          ["Benefit", "Fast installation"],
        ],
      },
      {
        key: "process-skids",
        name: "Process Skids",
        badge: "Assembly",
        category: "Fabrication",
        description: "Pre-assembled process skids for modules, tanks and utility systems.",
        tags: ["skid", "fabrication", "industrial"],
        specs: [
          ["Use", "Process modules"],
          ["Scope", "Cut, weld, assemble"],
          ["Benefit", "Single-point delivery"],
        ],
      },
      {
        key: "cnc-cut-plates",
        name: "CNC Cut Plates",
        badge: "Precision",
        category: "Fabrication",
        description: "Laser and plasma cut plates for structural and fabrication work.",
        tags: ["laser", "steel", "workshop"],
        specs: [
          ["Use", "Custom fabrication"],
          ["Method", "CNC laser and plasma"],
          ["Benefit", "Clean edge quality"],
        ],
      },
    ],
    "hardware.html": [
      {
        key: "chemical-anchors-new",
        name: "Chemical Anchors",
        badge: "Fixing",
        category: "Anchors",
        description: "Chemical anchor systems for heavy-duty concrete fixing and retrofits.",
        tags: ["anchor", "fastener", "steel"],
        specs: [
          ["Use", "Concrete anchoring"],
          ["Format", "Capsule and injectable"],
          ["Benefit", "High pull-out strength"],
        ],
      },
      {
        key: "wire-rope-slings-new",
        name: "Wire Rope Slings",
        badge: "Lifting",
        category: "Lifting",
        description: "Wire rope slings for rigging, lifting and material handling jobs.",
        tags: ["lifting", "cable", "industrial"],
        specs: [
          ["Use", "Rigging and lifting"],
          ["Type", "Single and multi-leg"],
          ["Benefit", "Factory tested"],
        ],
      },
      {
        key: "ubolts-clamps",
        name: "U-Bolts and Clamps",
        badge: "Hardware",
        category: "Clamping",
        description: "Precision U-bolts and clamps for piping, supports and cable trays.",
        tags: ["bolt", "clamp", "metal"],
        specs: [
          ["Use", "Pipe support and fastening"],
          ["Finish", "Galvanized or stainless"],
          ["Benefit", "Durable grip"],
        ],
      },
      {
        key: "forged-shackles",
        name: "Forged Shackles",
        badge: "Lifting",
        category: "Lifting",
        description: "Forged bow and dee shackles for lifting and load restraint applications.",
        tags: ["lifting", "shackle", "steel"],
        specs: [
          ["Use", "Load connection"],
          ["Type", "Bow and dee"],
          ["Benefit", "High safety factor"],
        ],
      },
      {
        key: "fastener-kits",
        name: "Fastener Kits",
        badge: "Kit",
        category: "Fasteners",
        description: "Mixed bolt, nut and washer kits for maintenance and assembly work.",
        tags: ["bolts", "nuts", "hardware"],
        specs: [
          ["Use", "Workshop and maintenance"],
          ["Contents", "Bolt, nut, washer sets"],
          ["Benefit", "Ready-to-install"],
        ],
      },
    ],
    "pipefittings.html": [
      {
        key: "long-radius-elbows",
        name: "Long Radius Elbows",
        badge: "Bend Flow",
        category: "Elbows",
        description: "Long radius elbows for smooth flow transitions in piping systems.",
        tags: ["pipe", "fitting", "elbow"],
        specs: [
          ["Use", "Flow direction change"],
          ["Radius", "Long radius"],
          ["Benefit", "Lower pressure drop"],
        ],
      },
      {
        key: "equal-tees",
        name: "Equal Tees",
        badge: "Branching",
        category: "Tees",
        description: "Equal tees for branch connections in process and utility pipelines.",
        tags: ["pipe", "tee", "steel"],
        specs: [
          ["Use", "Branch connections"],
          ["Type", "Equal tee"],
          ["Benefit", "Balanced flow"],
        ],
      },
      {
        key: "pipe-reducers",
        name: "Reducers",
        badge: "Transition",
        category: "Reducers",
        description: "Concentric and eccentric reducers for pipe size transitions.",
        tags: ["fittings", "reducer", "industrial"],
        specs: [
          ["Use", "Pipe size transition"],
          ["Type", "Concentric / eccentric"],
          ["Benefit", "Smooth flow control"],
        ],
      },
      {
        key: "pipe-flanges",
        name: "Flanges",
        badge: "Jointing",
        category: "Flanges",
        description: "Weld neck, slip-on and blind flanges for robust pipeline joints.",
        tags: ["flange", "steel", "pipe"],
        specs: [
          ["Use", "Pipe jointing"],
          ["Type", "WN / SO / BL"],
          ["Benefit", "Leak tight assembly"],
        ],
      },
      {
        key: "pipe-couplings",
        name: "Couplings",
        badge: "Connection",
        category: "Couplings",
        description: "Pipe couplings and sleeves for fast, reliable line connections.",
        tags: ["coupling", "pipe", "metal"],
        specs: [
          ["Use", "Line connection"],
          ["Type", "Full and half coupling"],
          ["Benefit", "Quick installation"],
        ],
      },
    ],
    "sheetsplates.html": [
      {
        key: "chequered-plates",
        name: "Chequered Plates",
        badge: "Anti-Slip",
        category: "Plates",
        description: "Chequered plates for walkways, floors and industrial platforms.",
        tags: ["steel", "plate", "pattern"],
        specs: [
          ["Use", "Anti-slip flooring"],
          ["Pattern", "Raised chequered"],
          ["Benefit", "Better traction"],
        ],
      },
      {
        key: "boiler-quality-plates",
        name: "Boiler Quality Plates",
        badge: "Pressure Grade",
        category: "Plates",
        description: "Boiler quality plates for pressure vessels and thermal equipment.",
        tags: ["plate", "steel", "industrial"],
        specs: [
          ["Use", "Boilers and vessels"],
          ["Grade", "BQ / pressure grade"],
          ["Benefit", "High temperature strength"],
        ],
      },
      {
        key: "ppgi-sheets",
        name: "PPGI Sheets",
        badge: "Pre-Coated",
        category: "Sheets",
        description: "Colour coated PPGI sheets for roofing and cladding projects.",
        tags: ["sheet", "coated", "metal"],
        specs: [
          ["Use", "Roofing and cladding"],
          ["Type", "Pre-painted GI"],
          ["Benefit", "Weather protection"],
        ],
      },
      {
        key: "hr-coils",
        name: "HR Coils",
        badge: "Mill Form",
        category: "Coils",
        description: "Hot rolled coils for downstream processing, fabrication and cutting.",
        tags: ["coil", "steel", "roll"],
        specs: [
          ["Use", "Downstream processing"],
          ["Form", "Hot rolled coil"],
          ["Benefit", "Easy conversion"],
        ],
      },
      {
        key: "cr-sheets",
        name: "CR Sheets",
        badge: "Cold Rolled",
        category: "Sheets",
        description: "Cold rolled sheets for precision fabrication and finishing work.",
        tags: ["sheet", "steel", "warehouse"],
        specs: [
          ["Use", "Precision fabrication"],
          ["Finish", "Smooth cold rolled"],
          ["Benefit", "Better surface finish"],
        ],
      },
    ],
    "stainlesssteel.html": [
      {
        key: "ss-pipe-tubes",
        name: "SS Pipe Tubes",
        badge: "Hygienic",
        category: "Tubes",
        description: "Stainless steel pipes and tubes for process, dairy and utility use.",
        tags: ["stainless", "pipe", "tube"],
        specs: [
          ["Use", "Process and utility lines"],
          ["Finish", "Polished or pickled"],
          ["Benefit", "Corrosion resistant"],
        ],
      },
      {
        key: "ss-sanitary-fittings",
        name: "SS Sanitary Fittings",
        badge: "Pharma",
        category: "Fittings",
        description: "Sanitary fittings and clamps for dairy, pharma and food-grade systems.",
        tags: ["stainless", "fitting", "pharma"],
        specs: [
          ["Use", "Dairy and pharma"],
          ["Type", "Clamp and weld fittings"],
          ["Benefit", "Clean finish"],
        ],
      },
      {
        key: "ss-wire-mesh",
        name: "SS Wire Mesh Screens",
        badge: "Screening",
        category: "Mesh",
        description: "Stainless wire mesh and screens for filtration and protection.",
        tags: ["mesh", "stainless", "screen"],
        specs: [
          ["Use", "Filtering and screening"],
          ["Form", "Woven mesh"],
          ["Benefit", "Long service life"],
        ],
      },
      {
        key: "ss-fasteners",
        name: "SS Fasteners",
        badge: "A2 / A4",
        category: "Fasteners",
        description: "Stainless bolts, nuts and washers for corrosive environments.",
        tags: ["stainless", "bolt", "fastener"],
        specs: [
          ["Use", "Corrosive service"],
          ["Grade", "A2 / A4"],
          ["Benefit", "Rust resistance"],
        ],
      },
      {
        key: "ss-sheets",
        name: "SS Sheets",
        badge: "Mirror Finish",
        category: "Sheets",
        description: "Stainless sheets for architectural, kitchen and industrial work.",
        tags: ["stainless", "sheet", "metal"],
        modalId: "ss-sheets",
        specs: [
          ["Use", "Fabrication and decor"],
          ["Finish", "2B / mirror / matte"],
          ["Benefit", "Easy cleaning"],
        ],
      },
    ],
    "steelpipes.html": [
      {
        key: "seamless-line-pipes",
        name: "Seamless Line Pipes",
        badge: "Pressure Safe",
        category: "Pipes",
        description: "Seamless steel pipes for pressure and process line service.",
        tags: ["pipe", "seamless", "steel"],
        specs: [
          ["Use", "Pressure and process lines"],
          ["Type", "Seamless"],
          ["Benefit", "No weld seam"],
        ],
      },
      {
        key: "erw-pipes-new",
        name: "ERW Pipes",
        badge: "General Purpose",
        category: "Pipes",
        description: "Electric resistance welded pipes for general structural use.",
        tags: ["pipe", "welded", "steel"],
        specs: [
          ["Use", "General structural lines"],
          ["Type", "ERW"],
          ["Benefit", "Cost effective"],
        ],
      },
      {
        key: "gi-pipes-new",
        name: "GI Pipes",
        badge: "Corrosion Shield",
        category: "Pipes",
        description: "Galvanized pipes for plumbing, fencing and outdoor systems.",
        tags: ["galvanized", "pipe", "steel"],
        specs: [
          ["Use", "Plumbing and fencing"],
          ["Coating", "Hot dip galvanized"],
          ["Benefit", "Corrosion resistance"],
        ],
      },
      {
        key: "boiler-tubes",
        name: "Boiler Tubes",
        badge: "Heat Rated",
        category: "Tubes",
        description: "Boiler tubes for heat exchange and thermal equipment.",
        tags: ["tube", "boiler", "industrial"],
        specs: [
          ["Use", "Heat exchange"],
          ["Type", "Boiler tube"],
          ["Benefit", "Thermal durability"],
        ],
      },
      {
        key: "line-pipe-spools",
        name: "Line Pipe Spools",
        badge: "Prefabricated",
        category: "Pipes",
        description: "Prefabricated pipe spools for fast site installation.",
        tags: ["pipeline", "steel", "industrial"],
        specs: [
          ["Use", "Site installation"],
          ["Scope", "Prefabricated spools"],
          ["Benefit", "Faster assembly"],
        ],
      },
    ],
    "structuralsteel.html": [
      {
        key: "hollow-sections-new",
        name: "Hollow Sections",
        badge: "Box Section",
        category: "Sections",
        description: "Square and rectangular hollow sections for framing and supports.",
        tags: ["hollow", "steel", "section"],
        specs: [
          ["Use", "Frames and supports"],
          ["Shape", "Square / rectangular"],
          ["Benefit", "High strength-to-weight"],
        ],
      },
      {
        key: "crane-rails-new",
        name: "Crane Rails",
        badge: "Rail Track",
        category: "Rails",
        description: "Crane rail sections for gantry and overhead handling systems.",
        tags: ["rail", "steel", "industrial"],
        specs: [
          ["Use", "Crane runways"],
          ["Form", "Rail sections"],
          ["Benefit", "Wear resistant"],
        ],
      },
      {
        key: "universal-columns",
        name: "Universal Columns",
        badge: "Heavy Section",
        category: "Beams",
        description: "Universal columns for building frames and heavy structures.",
        tags: ["beam", "steel", "structure"],
        specs: [
          ["Use", "Building frames"],
          ["Form", "Universal column"],
          ["Benefit", "Load bearing"],
        ],
      },
      {
        key: "tmt-bars-new",
        name: "TMT Bars",
        badge: "Rebar",
        category: "Bars",
        description: "TMT bars for reinforced concrete and civil construction.",
        tags: ["rebar", "steel", "construction"],
        specs: [
          ["Use", "Reinforced concrete"],
          ["Type", "TMT"],
          ["Benefit", "High bond strength"],
        ],
      },
      {
        key: "heavy-beams",
        name: "Heavy Beams",
        badge: "Structural",
        category: "Beams",
        description: "Heavy beams for plant sheds, bridges and industrial structures.",
        tags: ["beam", "steel", "warehouse"],
        specs: [
          ["Use", "Heavy structures"],
          ["Form", "Beam section"],
          ["Benefit", "High load capacity"],
        ],
      },
    ],
    "valves.html": [
      {
        key: "ball-valves-new",
        name: "Ball Valves",
        badge: "Quarter Turn",
        category: "Valves",
        description: "Ball valves for rapid on-off control in process lines.",
        tags: ["valve", "ball", "industrial"],
        specs: [
          ["Use", "On-off control"],
          ["Type", "Quarter turn"],
          ["Benefit", "Fast shutoff"],
        ],
      },
      {
        key: "butterfly-valves-new",
        name: "Butterfly Valves",
        badge: "Compact",
        category: "Valves",
        description: "Butterfly valves for low-drop flow control and isolation.",
        tags: ["valve", "butterfly", "metal"],
        specs: [
          ["Use", "Isolation and control"],
          ["Type", "Wafer / lug"],
          ["Benefit", "Compact design"],
        ],
      },
      {
        key: "globe-valves",
        name: "Globe Valves",
        badge: "Throttling",
        category: "Valves",
        description: "Globe valves for throttling and precise flow regulation.",
        tags: ["valve", "globe", "steel"],
        specs: [
          ["Use", "Flow regulation"],
          ["Type", "Globe"],
          ["Benefit", "Fine control"],
        ],
      },
      {
        key: "check-valves",
        name: "Check Valves",
        badge: "Non Return",
        category: "Valves",
        description: "Check valves that prevent reverse flow in pipelines and pumps.",
        tags: ["valve", "check", "pipe"],
        specs: [
          ["Use", "Backflow prevention"],
          ["Type", "Swing / lift"],
          ["Benefit", "Protects equipment"],
        ],
      },
      {
        key: "knife-gate-valves",
        name: "Knife Gate Valves",
        badge: "Slurry",
        category: "Valves",
        description: "Knife gate valves for slurry, pulp and abrasive media handling.",
        tags: ["valve", "gate", "industrial"],
        specs: [
          ["Use", "Slurry and solids"],
          ["Type", "Knife gate"],
          ["Benefit", "Strong sealing"],
        ],
      },
    ],
  };

  const PAGE_MODAL_TARGETS = {
    "exportbulk.html": [
      "fcl-packing",
      "palletized-export",
      "wooden-crates",
      "steel-pallets",
      "bulk-wrap",
    ],
    "fabrication.html": [
      "staircases-railings",
      "structural-erection",
      "thread-cutting",
      "cutting-sawing",
      "assembly-skids",
    ],
    "hardware.html": [
      "chemical-anchors",
      "wire-rope-slings",
      "u-bolts",
      "bolts",
      "clamps",
    ],
    "pipefittings.html": [
      "buttweld-fittings",
      "forged-fittings",
      "elbows",
      "tees",
      "reducers",
      "flanges",
    ],
    "sheetsplates.html": [
      "ppgi-sheets",
      "boiler-plates",
      "ms-sheets",
      "gi-sheets",
      "ss-sheets",
    ],
    "stainlesssteel.html": [
      "ss-pipes-tubes",
      "ss-sanitary-fittings",
      "ss-wire-mesh",
      "ss-fittings-flanges",
      "ss-sheets",
    ],
    "steelpipes.html": [
      "api-line-pipes",
      "gi-pipes",
      "seamless-pipes",
      "erw-pipes",
      "ms-black-pipes",
    ],
    "structuralsteel.html": [
      "hollow-sections",
      "crane-rail",
      "angles",
      "channels",
      "beams",
    ],
    "valves.html": [
      "actuated-valves",
      "safety-relief-valves",
      "valves",
      "instruments",
      "flow",
    ],
  };

  function slugify(value) {
    return String(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function imageUrl(seed, tags) {
    return "https://loremflickr.com/1200/900/" + tags + "?lock=" + encodeURIComponent(seed);
  }

  function collectModalImages(modalId) {
    if (!modalId) return [];
    const modal = document.getElementById("modal-" + modalId);
    if (!modal) return [];
    const images = [];
    modal.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (src && !images.includes(src)) images.push(src);
    });
    return images;
  }

  function collectFallbackImages() {
    const images = [];
    document
      .querySelectorAll(".category-item:not(.isi-extra-product) img, .modal img")
      .forEach((img) => {
        const src = img.getAttribute("src") || "";
        if (src && !images.includes(src)) images.push(src);
      });
    return images;
  }

  function buildImages(pageKey, item, index, imagePool, fallbackPool) {
    const combined = [];
    const add = (src) => {
      if (src && !combined.includes(src)) combined.push(src);
    };

    (imagePool || []).forEach(add);
    (fallbackPool || []).forEach(add);

    if (combined.length) {
      const seed = index * 3;
      const offset = seed % combined.length;
      const rotated = combined.slice(offset).concat(combined.slice(0, offset));
      return rotated.slice(0, 3);
    }

    const base = pageKey.replace(/\.html$/, "") + "-" + item.key + "-" + index;
    const tags = item.tags && item.tags.length ? item.tags.join(",") : "industrial,steel";
    const altTags = item.tags && item.tags.length > 1 ? item.tags.slice(0, 2).reverse().join(",") : tags;
    return [
      imageUrl(base + "-1", tags),
      imageUrl(base + "-2", altTags),
      imageUrl(base + "-3", "industrial,steel,workshop"),
    ];
  }

  function stripDecorations(text) {
    return String(text || "").replace(/^[^\w]+/, "").trim();
  }

  function cleanupIcons() {
    document.querySelectorAll(".why-icon, .cert-ico").forEach((el) => el.remove());
    document.querySelectorAll(".feature-box h4").forEach((heading) => {
      heading.removeAttribute("data-icon");
      heading.textContent = stripDecorations(heading.textContent);
    });
    document.querySelectorAll(".new-badge, .category-badge, .qv-badge, .modal-header h2").forEach((el) => {
      el.textContent = stripDecorations(el.textContent);
    });
  }

  function normalizeSpecs(specs) {
    return (specs || []).map((row) => ({ label: row[0], value: row[1] }));
  }

  function buildCard(item) {
    const cardAction = item.modalId
      ? `openModal('${item.modalId}', this)`
      : `openQuickView('${item.key}')`;
    return `
      <div class="category-item reveal isi-extra-product" data-isi-extra-products="true" data-category="${slugify(item.category)}" data-name="${item.name}" onclick="${cardAction}">
        <span class="new-badge">New Arrival</span>
        <img src="${item.images[0]}" alt="${item.name}" class="category-image" />
        <div class="category-info">
          <span class="category-badge">${item.badge}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  }

  function injectProducts() {
    const pageKey = (location.pathname.split("/").pop() || "").toLowerCase();
    const items = PAGE_PRODUCTS[pageKey];
    if (!items || !items.length) return;
    const modalTargets = PAGE_MODAL_TARGETS[pageKey] || [];
    const fallbackImages = collectFallbackImages();

    const quickViewData = {};
    items.forEach((item, index) => {
      item.modalId = modalTargets[index] || item.modalId || null;
      const modalImages = collectModalImages(item.modalId);
      item.images = buildImages(pageKey, item, index, modalImages, fallbackImages);
      quickViewData[item.key] = {
        badge: item.badge,
        tags: item.tags || [],
        name: item.name,
        description: item.description,
        images: item.images,
        specs: normalizeSpecs(item.specs),
        features: [],
      };
    });

    window.quickViewData = Object.assign({}, window.quickViewData || {}, quickViewData);

    const grid = document.getElementById("productGrid") || document.querySelector(".category-grid");
    if (!grid) return;
    if (grid.querySelector('[data-isi-extra-products="true"]')) return;

    grid.insertAdjacentHTML("beforeend", items.map(buildCard).join(""));

    const counter = document.getElementById("resultsCount");
    if (counter) {
      const total = grid.querySelectorAll(".category-item").length;
      counter.textContent = "Showing " + total + " products";
    }

    if (typeof initRevealOnScroll === "function") {
      initRevealOnScroll();
    }
  }

  let quickViewTimer = null;

  function startQuickViewTimer() {
    stopQuickViewTimer();
    quickViewTimer = window.setInterval(function () {
      if (
        document.getElementById("quickViewModal")?.classList.contains("active") &&
        typeof qvNextImage === "function"
      ) {
        qvNextImage();
      }
    }, 4200);
  }

  function stopQuickViewTimer() {
    if (quickViewTimer) {
      window.clearInterval(quickViewTimer);
      quickViewTimer = null;
    }
  }

  if (typeof window.openQuickView === "function") {
    const originalOpenQuickView = window.openQuickView;
    window.openQuickView = function (key) {
      originalOpenQuickView(key);
      startQuickViewTimer();
    };
  }

  if (typeof window.closeQuickView === "function") {
    const originalCloseQuickView = window.closeQuickView;
    window.closeQuickView = function () {
      stopQuickViewTimer();
      originalCloseQuickView();
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    cleanupIcons();
    injectProducts();
  });
})();
