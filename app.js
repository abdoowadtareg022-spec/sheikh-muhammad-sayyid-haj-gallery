(function () {
  "use strict";

  const config = window.GALLERY_CONFIG;
  if (!config) return;

  const state = {
    category: "all",
    query: "",
    visiblePhotos: [],
    lightboxIndex: -1,
    zoomed: false,
    touchStartX: 0
  };

  const els = {
    filterTabs: document.getElementById("filterTabs"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    galleryRoot: document.getElementById("galleryRoot"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    guideBtn: document.getElementById("guideBtn"),
    footerGuideBtn: document.getElementById("footerGuideBtn"),
    guideModal: document.getElementById("guideModal"),
    guideClose: document.getElementById("guideClose"),
    lightbox: document.getElementById("lightbox"),
    lbImg: document.getElementById("lbImg"),
    lbCounter: document.getElementById("lbCounter"),
    lbTitle: document.getElementById("lbTitle"),
    lbDesc: document.getElementById("lbDesc"),
    lbMeta: document.getElementById("lbMeta"),
    lbDownload: document.getElementById("lbDownload"),
    lbCopy: document.getElementById("lbCopy"),
    lbZoom: document.getElementById("lbZoom"),
    lbClose: document.getElementById("lbClose"),
    lbPrev: document.getElementById("lbPrev"),
    lbNext: document.getElementById("lbNext"),
    toast: document.getElementById("toast")
  };

  const ICONS = {
    expand:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg>',
    download:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    sun:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toArabicDigits(num) {
    return String(num).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  function normalizeArabic(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();
  }

  function matchesQuery(photo, q) {
    if (!q) return true;
    const haystack = normalizeArabic(
      [photo.title, photo.alt, photo.description, photo.categoryLabel, (photo.tags || []).join(" ")].join(" ")
    );
    return haystack.includes(normalizeArabic(q));
  }

  function getCountForCategory(catId) {
    if (catId === "all") return config.photos.length;
    return config.photos.filter((p) => p.category === catId).length;
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem("gallery-theme");
    const theme = saved === "dark" ? "dark" : "light";
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeIcon.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
    els.themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الليلي"
    );
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("gallery-theme", next);
    } catch (_) {}
  }

  /* ---------- Filter Tabs ---------- */
  function renderTabs() {
    els.filterTabs.innerHTML = config.categories
      .map((cat) => {
        const count = getCountForCategory(cat.id);
        const active = state.category === cat.id;
        return `
          <button
            type="button"
            class="filter-tab${active ? " is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${escapeHtml(cat.id)}"
            id="tab-${escapeHtml(cat.id)}"
          >
            <span>${escapeHtml(cat.shortLabel)}</span>
            <span class="filter-count">${toArabicDigits(count)}</span>
          </button>
        `;
      })
      .join("");
  }

  /* ---------- Render Cards ---------- */
  function renderFeaturedCard(photo, globalIdx) {
    return `
      <article class="featured-card" data-photo-id="${escapeHtml(photo.id)}">
        <div class="featured-media" data-open-index="${globalIdx}" role="button" tabindex="0" aria-label="عرض صورة ${escapeHtml(photo.title)} بالحجم الكامل">
          <img
            src="${escapeHtml(photo.src)}"
            alt="${escapeHtml(photo.alt)}"
            width="${photo.width}"
            height="${photo.height}"
            loading="eager"
            decoding="async"
            style="object-position: ${escapeHtml(photo.objectPosition || "50% 25%")};"
          />
          <div class="media-overlay-actions">
            <button type="button" class="overlay-icon-btn" data-open-index="${globalIdx}" aria-label="تكبير الصورة">
              ${ICONS.expand}
            </button>
          </div>
        </div>
        <div class="featured-body">
          <div>
            <span class="featured-label">صورة مميزة</span>
            <h3 class="featured-title">${escapeHtml(photo.title)}</h3>
            <p class="featured-desc">${escapeHtml(photo.description)}</p>
            <div class="meta-line">
              <span dir="ltr">${photo.width} × ${photo.height}</span>
              <span>•</span>
              <span>${toArabicDigits(photo.sizeKB)} ك.ب</span>
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-primary" data-open-index="${globalIdx}" id="open-${escapeHtml(photo.id)}">
              ${ICONS.expand}
              <span>عرض بالحجم الكامل</span>
            </button>
            <a class="btn-secondary" href="${escapeHtml(photo.src)}" download="${escapeHtml(photo.filename)}">
              ${ICONS.download}
              <span>تحميل الصورة</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderPhotoCard(photo, globalIdx, isPortrait) {
    const mediaClass = isPortrait ? "is-portrait" : "is-square";
    return `
      <figure class="photo-card" data-photo-id="${escapeHtml(photo.id)}">
        <div class="photo-media ${mediaClass}" data-open-index="${globalIdx}" role="button" tabindex="0" aria-label="عرض صورة ${escapeHtml(photo.title)} بالحجم الكامل">
          <img
            src="${escapeHtml(photo.src)}"
            alt="${escapeHtml(photo.alt)}"
            width="${photo.width}"
            height="${photo.height}"
            loading="eager"
            decoding="async"
            style="object-position: ${escapeHtml(photo.objectPosition || "50% 25%")};"
          />
          <div class="media-overlay-actions">
            <button type="button" class="overlay-icon-btn" data-open-index="${globalIdx}" aria-label="تكبير الصورة">
              ${ICONS.expand}
            </button>
          </div>
        </div>
        <figcaption class="photo-caption">
          <h3 class="photo-title">${escapeHtml(photo.title)}</h3>
          <div class="photo-footer">
            <span dir="ltr">${photo.width}×${photo.height}</span>
            <a class="card-dl-link" href="${escapeHtml(photo.src)}" download="${escapeHtml(photo.filename)}" aria-label="تحميل ${escapeHtml(photo.title)}">
              ${ICONS.download}
              <span>تحميل</span>
            </a>
          </div>
        </figcaption>
      </figure>
    `;
  }

  function renderGallery() {
    const visibleCategories = config.categories.filter(
      (cat) => cat.id !== "all" && (state.category === "all" || state.category === cat.id)
    );

    const flatVisible = [];
    const sectionsHtml = [];

    visibleCategories.forEach((cat) => {
      const photos = config.photos.filter(
        (p) => p.category === cat.id && matchesQuery(p, state.query)
      );
      if (photos.length === 0) return;

      const featured = photos.find((p) => p.featured) || null;
      const others = featured ? photos.filter((p) => p.id !== featured.id) : photos;

      let contentHtml = "";
      if (featured) {
        const idx = flatVisible.length;
        flatVisible.push(featured);
        contentHtml += renderFeaturedCard(featured, idx);
      }

      if (others.length > 0) {
        const isPortraitSection = others.every((p) => p.aspect === "portrait");
        const gridClass = isPortraitSection ? "portrait-grid" : "square-grid";
        const cardsHtml = others
          .map((p) => {
            const idx = flatVisible.length;
            flatVisible.push(p);
            return renderPhotoCard(p, idx, p.aspect === "portrait");
          })
          .join("");
        contentHtml += `<div class="${gridClass}">${cardsHtml}</div>`;
      }

      sectionsHtml.push(`
        <section class="gallery-section" id="section-${escapeHtml(cat.id)}" aria-labelledby="heading-${escapeHtml(cat.id)}">
          <div class="section-header">
            <div class="section-title-group">
              <span class="section-eyebrow">قسم الأرشيف</span>
              <h2 class="section-title" id="heading-${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</h2>
              <p class="section-subtitle">${escapeHtml(cat.subtitle || "")}</p>
            </div>
            <span class="section-count-badge">${toArabicDigits(photos.length)} ${photos.length === 1 ? "صورة" : "صور"}</span>
          </div>
          ${contentHtml}
        </section>
      `);
    });

    state.visiblePhotos = flatVisible;

    if (sectionsHtml.length === 0) {
      els.galleryRoot.innerHTML = `
        <div class="empty-state">
          <h3>لم نجد صوراً مطابقة للبحث</h3>
          <p>جرّب كلمة بحث أخرى مثل «محمد سيد حاج» أو «عبد الحفيظ» أو «المسجد».</p>
          <button type="button" class="btn-primary" id="resetFiltersBtn">عرض كل الصور</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.query = "";
          state.category = "all";
          els.searchInput.value = "";
          els.searchClear.classList.remove("is-visible");
          renderTabs();
          renderGallery();
        });
      }
      return;
    }

    els.galleryRoot.innerHTML = sectionsHtml.join("");
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(index) {
    if (index < 0 || index >= state.visiblePhotos.length) return;
    state.lightboxIndex = index;
    state.zoomed = false;
    updateLightbox();
    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.lbClose.focus();
  }

  function closeLightbox() {
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.zoomed = false;
    els.lbImg.classList.remove("is-zoomed");
  }

  function stepLightbox(delta) {
    const len = state.visiblePhotos.length;
    if (len === 0) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    state.zoomed = false;
    updateLightbox();
  }

  function updateLightbox() {
    const photo = state.visiblePhotos[state.lightboxIndex];
    if (!photo) return;
    els.lbImg.src = photo.src;
    els.lbImg.alt = photo.alt;
    els.lbImg.classList.remove("is-zoomed");
    els.lbTitle.textContent = photo.title;
    els.lbDesc.textContent = photo.description;
    els.lbMeta.innerHTML = `<span dir="ltr">${photo.width} × ${photo.height}</span> • ${toArabicDigits(photo.sizeKB)} ك.ب`;
    els.lbCounter.textContent = `${toArabicDigits(state.lightboxIndex + 1)} / ${toArabicDigits(
      state.visiblePhotos.length
    )}`;
    els.lbDownload.href = photo.src;
    els.lbDownload.setAttribute("download", photo.filename);
    const hasMultiple = state.visiblePhotos.length > 1;
    els.lbPrev.style.display = hasMultiple ? "grid" : "none";
    els.lbNext.style.display = hasMultiple ? "grid" : "none";
  }

  function toggleZoom() {
    state.zoomed = !state.zoomed;
    els.lbImg.classList.toggle("is-zoomed", state.zoomed);
  }

  async function copyPhotoUrl() {
    const photo = state.visiblePhotos[state.lightboxIndex];
    if (!photo) return;
    const url = new URL(photo.src, window.location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      showToast("تم نسخ رابط الصورة");
    } catch (_) {
      showToast("تعذّر النسخ التلقائي — يمكنك استخدام زر التحميل");
    }
  }

  /* ---------- Publish Guide Modal ---------- */
  function openGuide() {
    els.guideModal.classList.add("is-open");
    els.guideModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.guideClose.focus();
  }

  function closeGuide() {
    els.guideModal.classList.remove("is-open");
    els.guideModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);

    els.filterTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.getAttribute("data-category");
      renderTabs();
      renderGallery();
    });

    els.searchInput.addEventListener("input", () => {
      state.query = els.searchInput.value.trim();
      els.searchClear.classList.toggle("is-visible", state.query.length > 0);
      renderGallery();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      els.searchClear.classList.remove("is-visible");
      els.searchInput.focus();
      renderGallery();
    });

    els.galleryRoot.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-index]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-open-index"));
      openLightbox(idx);
    });

    els.galleryRoot.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const trigger = e.target.closest("[data-open-index]");
      if (!trigger) return;
      e.preventDefault();
      openLightbox(Number(trigger.getAttribute("data-open-index")));
    });

    els.lbClose.addEventListener("click", closeLightbox);
    els.lbPrev.addEventListener("click", () => stepLightbox(-1));
    els.lbNext.addEventListener("click", () => stepLightbox(1));
    els.lbImg.addEventListener("click", toggleZoom);
    els.lbZoom.addEventListener("click", toggleZoom);
    els.lbCopy.addEventListener("click", copyPhotoUrl);

    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox || e.target.classList.contains("lightbox-stage")) {
        closeLightbox();
      }
    });

    els.lightbox.addEventListener(
      "touchstart",
      (e) => {
        state.touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    els.lightbox.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - state.touchStartX;
        if (Math.abs(dx) > 52) {
          // RTL intuitive swipe
          stepLightbox(dx > 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    els.guideBtn.addEventListener("click", openGuide);
    els.footerGuideBtn.addEventListener("click", openGuide);
    els.guideClose.addEventListener("click", closeGuide);
    els.guideModal.addEventListener("click", (e) => {
      if (e.target === els.guideModal) closeGuide();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.lightbox.classList.contains("is-open")) closeLightbox();
        else if (els.guideModal.classList.contains("is-open")) closeGuide();
      } else if (els.lightbox.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") stepLightbox(1);
        if (e.key === "ArrowRight") stepLightbox(-1);
      }
    });
  }

  /* ---------- Init ---------- */
  initTheme();
  renderTabs();
  renderGallery();
  bindEvents();
})();
