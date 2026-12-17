/**
 * ============================================================================
 * SCRIPT.JS — INTERAKSI, ANIMASI 60 FPS & RENDER KONTEN DARI DATA.JS
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  // Deteksi preferensi gerak & kemampuan perangkat
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Status global halaman (menghentikan animasi berat saat tab tidak aktif)
  let isTabVisible = !document.hidden;
  let currentTheme = "space";
  let soundEnabled = false;
  let audioCtx = null;

  // ==========================================================================
  // 1. HELPER UTILITAS & IKON SVG LAYANAN TOKO
  // ==========================================================================
  const SERVICE_ICONS = {
    printer:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    photo:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    "id-card":
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2"/><path d="M15 12h2"/><path d="M7 16c.5-1.5 2-2 3-2s2.5.5 3 2"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    video:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
    box:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    camera:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Konversi URL YouTube atau Google Drive ke URL embed aman
  function parseVideoEmbed(type, src) {
    const cleanSrc = (src || "").trim();
    if (!cleanSrc) return null;

    if (type === "mp4" || /\.mp4(\?.*)?$/i.test(cleanSrc)) {
      return { kind: "mp4", url: cleanSrc };
    }

    if (type === "youtube" || /youtu\.be|youtube\.com/i.test(cleanSrc)) {
      let id = "";
      const match = cleanSrc.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
      );
      if (match) id = match[1];
      else if (/^[A-Za-z0-9_-]{11}$/.test(cleanSrc)) id = cleanSrc;
      if (id) {
        return {
          kind: "iframe",
          url: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`
        };
      }
    }

    if (type === "gdrive" || /drive\.google\.com/i.test(cleanSrc)) {
      const match = cleanSrc.match(/\/d\/([A-Za-z0-9_-]+)/);
      const id = match ? match[1] : "";
      if (id) {
        return {
          kind: "iframe",
          url: `https://drive.google.com/file/d/${id}/preview`
        };
      }
      if (type === "instagram" || /instagram\.com\/(reel|p)\//i.test(cleanSrc)) {
      const match = cleanSrc.match(/instagram\.com\/(reel|p)\/([A-Za-z0-9_-]+)/i);
      if (match) {
        return {
          kind: "iframe",
          url: `https://www.instagram.com/${match[1]}/${match[2]}/embed/`
        };
      }
    }

    return { kind: "iframe", url: cleanSrc };
    }

    if (type === "instagram" || /instagram\.com\/(reel|p)\//i.test(cleanSrc)) {
      const match = cleanSrc.match(/instagram\.com\/(reel|p)\/([A-Za-z0-9_-]+)/i);
      if (match) {
        return {
          kind: "iframe",
          url: `https://www.instagram.com/${match[1]}/${match[2]}/embed/`
        };
      }
    }

    return { kind: "iframe", url: cleanSrc };
  }

  // ==========================================================================
  // 2. RENDER KONTEN DARI DATA.JS
  // ==========================================================================
  function hydrateProfileAndHero() {
    const p = DATA.profile;
    const heroName = document.getElementById("heroName");
    const heroTagline = document.getElementById("heroTagline");
    const showreelCaption = document.getElementById("showreelCaption");
    const showreelVideo = document.getElementById("showreelVideo");
    const showreelPlaceholder = document.getElementById("showreelPlaceholder");
    const showreelMuteBtn = document.getElementById("showreelMuteBtn");
    const showreelMuteLabel = document.getElementById("showreelMuteLabel");

    if (heroName) heroName.textContent = p.name;
    if (heroTagline) heroTagline.textContent = p.heroTagline;
    if (showreelCaption) showreelCaption.textContent = p.showreel.caption;

    const showreelViewport = showreelVideo ? showreelVideo.parentElement : null;

    if (p.showreel.videoSrc && p.showreel.videoType && p.showreel.videoType !== "mp4") {
      const parsed = parseVideoEmbed(p.showreel.videoType, p.showreel.videoSrc);
      if (parsed && parsed.kind === "iframe" && showreelViewport) {
        if (showreelVideo) showreelVideo.hidden = true;
        if (showreelPlaceholder) showreelPlaceholder.hidden = true;
        if (showreelMuteBtn) showreelMuteBtn.hidden = true;
        const iframe = document.createElement("iframe");
        iframe.className = "showreel-iframe";
        iframe.src = parsed.url;
        iframe.title = p.showreel.caption || "Showreel Moch Sholeh";
        iframe.allow = "autoplay; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        showreelViewport.appendChild(iframe);
      }
    } else if (showreelVideo && p.showreel.videoSrc) {
      showreelVideo.poster = p.showreel.poster;
      showreelVideo.src = p.showreel.videoSrc;
      if (showreelPlaceholder) showreelPlaceholder.hidden = true;
      showreelVideo.play().catch(() => {});
    } else if (showreelPlaceholder) {
      const img = showreelPlaceholder.querySelector("img");
      if (img && p.showreel.poster) img.src = p.showreel.poster;
      if (showreelMuteBtn) showreelMuteBtn.hidden = true;
    }

    if (showreelMuteBtn && showreelVideo) {
      showreelMuteBtn.addEventListener("click", () => {
        showreelVideo.muted = !showreelVideo.muted;
        const isUnmuted = !showreelVideo.muted;
        showreelMuteBtn.setAttribute("aria-pressed", String(isUnmuted));
        showreelMuteBtn.setAttribute(
          "aria-label",
          isUnmuted ? "Matikan suara showreel" : "Nyalakan suara showreel"
        );
        if (showreelMuteLabel) {
          showreelMuteLabel.textContent = isUnmuted ? "Mute" : "Unmute";
        }
      });
    }
  }

  function renderPortfolioFilters() {
    const container = document.getElementById("portfolioFilters");
    if (!container) return;

    container.innerHTML = DATA.portfolioCategories
      .map(
        (cat, idx) => `
        <button
          type="button"
          class="filter-pill ${idx === 0 ? "is-active" : ""}"
          role="tab"
          aria-selected="${idx === 0 ? "true" : "false"}"
          data-category="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      const category = btn.dataset.category;

      container.querySelectorAll(".filter-pill").forEach((pill) => {
        const active = pill === btn;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-selected", String(active));
      });

      renderPortfolioGrid(category, true);
    });
  }

  function renderPortfolioGrid(activeCategory = "Semua", animateFilter = false) {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    const items =
      activeCategory === "Semua"
        ? DATA.portfolio
        : DATA.portfolio.filter((item) => item.category === activeCategory);

    if (!items.length) {
      grid.innerHTML =
        '<p class="section-subtitle">Belum ada karya pada kategori ini. Tambahkan di <code>data.js</code>.</p>';
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const toolsHtml = (item.tools || [])
          .map((t) => `<span class="tool-chip">${escapeHtml(t)}</span>`)
          .join("");

        if (item.type === "before-after") {
          return `
            <article class="work-card stagger-card" data-work-id="${escapeHtml(item.id)}">
              <div class="ba-slider" data-ba-slider>
                <img
                  class="ba-img"
                  src="${escapeHtml(item.beforeImage)}"
                  alt="${escapeHtml(item.alt)} — Sebelum"
                  width="${item.width}"
                  height="${item.height}"
                  loading="lazy"
                />
                <div class="ba-after-wrap">
                  <img
                    class="ba-img"
                    src="${escapeHtml(item.afterImage)}"
                    alt="${escapeHtml(item.alt)} — Sesudah"
                    width="${item.width}"
                    height="${item.height}"
                    loading="lazy"
                  />
                </div>
                <span class="ba-label ba-label-before">${escapeHtml(item.beforeLabel || "Before")}</span>
                <span class="ba-label ba-label-after">${escapeHtml(item.afterLabel || "After")}</span>
                <div class="ba-divider"><div class="ba-handle" aria-hidden="true">⇄</div></div>
                <input
                  type="range"
                  class="ba-range"
                  min="0"
                  max="100"
                  value="50"
                  aria-label="Geser pembanding sebelum dan sesudah untuk ${escapeHtml(item.title)}"
                />
              </div>
              <div class="work-body">
                <span class="work-category">${escapeHtml(item.category)}</span>
                <h3 class="work-title">${escapeHtml(item.title)}</h3>
                <div class="work-tools">${toolsHtml}</div>
              </div>
            </article>
          `;
        }

        if (item.type === "video") {
          const mediaInner = item.previewVideo
            ? `
                <video
                  class="card-preview-video"
                  src="${escapeHtml(item.previewVideo)}"
                  poster="${escapeHtml(item.thumbnail)}"
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  width="${item.width}"
                  height="${item.height}"
                ></video>
                <span class="work-live-pill" aria-hidden="true">
                  <span class="work-live-dot"></span>
                  VIDEO
                </span>
              `
            : `
                <img
                  src="${escapeHtml(item.thumbnail)}"
                  ${item.fallbackThumbnail ? `onerror="this.onerror=null;this.src='${escapeHtml(item.fallbackThumbnail)}';"` : ""}
                  alt="${escapeHtml(item.alt)}"
                  width="${item.width}"
                  height="${item.height}"
                  loading="lazy"
                />
              `;

          return `
            <article class="work-card stagger-card tilt-card" data-work-id="${escapeHtml(item.id)}">
              <button
                type="button"
                class="work-media-btn"
                data-open-video="${escapeHtml(item.id)}"
                aria-label="Putar video ${escapeHtml(item.title)}"
              >
                ${mediaInner}
                <span class="work-play-badge" aria-hidden="true">
                  <span class="work-play-circle">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <polygon points="8 5 19 12 8 19 8 5"></polygon>
                    </svg>
                  </span>
                </span>
              </button>
              <div class="work-body">
                <span class="work-category">${escapeHtml(item.category)}</span>
                <h3 class="work-title">${escapeHtml(item.title)}</h3>
                <div class="work-tools">${toolsHtml}</div>
              </div>
            </article>
          `;
        }

        // Kartu gambar -> buka Lightbox
        return `
          <article class="work-card stagger-card tilt-card" data-work-id="${escapeHtml(item.id)}">
            <button
              type="button"
              class="work-media-btn"
              data-open-lightbox="portfolio"
              data-lightbox-id="${escapeHtml(item.id)}"
              aria-label="Perbesar gambar ${escapeHtml(item.title)}"
            >
              <img
                src="${escapeHtml(item.thumbnail)}"
                alt="${escapeHtml(item.alt)}"
                width="${item.width}"
                height="${item.height}"
                loading="lazy"
              />
              <span class="work-zoom-hint" aria-hidden="true">Lihat penuh</span>
            </button>
            <div class="work-body">
              <span class="work-category">${escapeHtml(item.category)}</span>
              <h3 class="work-title">${escapeHtml(item.title)}</h3>
              <div class="work-tools">${toolsHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    initBeforeAfterSliders(grid);
    initTiltAndTapEffects(grid);
    initCardPreviewVideos(grid);

    // Animasi halus saat berganti filter kategori
    if (animateFilter && !prefersReducedMotion && window.gsap) {
      window.gsap.fromTo(
        grid.querySelectorAll(".work-card"),
        { opacity: 0, y: 20, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, stagger: 0.06, ease: "power2.out" }
      );
    }
  }

  // Putar preview video lokal hanya saat kartu masuk viewport (hemat baterai & tetap 60 fps)
  let previewVideoObserver = null;
  function initCardPreviewVideos(scope = document) {
    const videos = scope.querySelectorAll("video.card-preview-video");
    if (!videos.length || prefersReducedMotion) return;

    if (previewVideoObserver) previewVideoObserver.disconnect();

    if ("IntersectionObserver" in window) {
      previewVideoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting && isTabVisible) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      videos.forEach((vid) => previewVideoObserver.observe(vid));
    } else {
      videos.forEach((vid) => vid.play().catch(() => {}));
    }
  }

  // Render embed resmi Reels & Postingan Instagram
  function renderInstagramShowcase() {
    const grid = document.getElementById("igShowcaseGrid");
    const section = document.getElementById("igShowcaseSection");
    const items = DATA.instagramWorks || [];
    if (!grid) return;
    if (!items.length) {
      if (section) section.hidden = true;
      return;
    }

    grid.innerHTML = items
      .map(
        (item) => `
        <article class="ig-embed-card stagger-card">
          <div class="ig-embed-top">
            <span class="ig-embed-badge">${escapeHtml(item.type)}</span>
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener"
              class="ig-embed-ext"
              aria-label="Buka ${escapeHtml(item.label)} di Instagram"
            >
              Buka di Instagram ↗
            </a>
          </div>
          <div class="ig-embed-frame-wrap">
            <iframe
              class="ig-embed-iframe"
              src="${escapeHtml(item.embedUrl)}"
              title="${escapeHtml(item.label)}"
              loading="lazy"
              allowtransparency="true"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Render daftar akun Instagram & TikTok brand yang pernah dikelola
  function renderManagedAccounts() {
    const grid = document.getElementById("managedBrandsGrid");
    const section = document.getElementById("managedBrandsSection");
    const accounts = DATA.managedAccounts || [];
    if (!grid) return;
    if (!accounts.length) {
      if (section) section.hidden = true;
      return;
    }

    const igIcon =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>';
    const tiktokIcon =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>';

    grid.innerHTML = accounts
      .map(
        (acc) => `
        <article class="brand-account-card stagger-card">
          <div>
            <h4 class="brand-account-name">${escapeHtml(acc.name)}</h4>
            <p class="brand-account-role">${escapeHtml(acc.role)}</p>
          </div>
          <div class="brand-social-links">
            ${
              acc.instagramUrl
                ? `<a href="${escapeHtml(acc.instagramUrl)}" target="_blank" rel="noopener" class="brand-social-btn" aria-label="Buka Instagram ${escapeHtml(acc.instagramHandle)}">
                    ${igIcon}
                    <span>${escapeHtml(acc.instagramHandle)}</span>
                    <span class="brand-social-badge">IG</span>
                  </a>`
                : ""
            }
            ${
              acc.tiktokUrl
                ? `<a href="${escapeHtml(acc.tiktokUrl)}" target="_blank" rel="noopener" class="brand-social-btn" aria-label="Buka TikTok ${escapeHtml(acc.tiktokHandle)}">
                    ${tiktokIcon}
                    <span>${escapeHtml(acc.tiktokHandle)}</span>
                    <span class="brand-social-badge">TikTok</span>
                  </a>`
                : ""
            }
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderEvents() {
    const timeline = document.getElementById("eventTimeline");
    if (!timeline) return;

    timeline.innerHTML = DATA.events
      .map(
        (ev) => `
        <article class="mission-item reveal-up">
          <div class="mission-planet" style="--planet-color: ${escapeHtml(ev.planetColor || "#22d3ee")}" aria-hidden="true"></div>
          <div class="mission-card">
            <div class="mission-thumb">
              <img
                src="${escapeHtml(ev.thumbnail)}"
                ${ev.fallbackThumbnail ? `onerror="this.onerror=null;this.src='${escapeHtml(ev.fallbackThumbnail)}';"` : ""}
                alt="${escapeHtml(ev.alt)}"
                width="${ev.width}"
                height="${ev.height}"
                loading="lazy"
              />
            </div>
            <div class="mission-info">
              <div class="mission-meta">
                <span class="mission-year">${escapeHtml(ev.year)}</span>
                <span class="mission-role">${escapeHtml(ev.role)}</span>
              </div>
              <h3 class="mission-name">${escapeHtml(ev.name)}</h3>
              <p class="mission-task">${escapeHtml(ev.task)}</p>
              ${
                ev.externalUrl
                  ? `<a
                      href="${escapeHtml(ev.externalUrl)}"
                      target="_blank"
                      rel="noopener"
                      class="btn btn-primary"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                        <polygon points="8 5 19 12 8 19 8 5"></polygon>
                      </svg>
                      <span>Tonton Hasil</span>
                    </a>`
                  : `<button
                      type="button"
                      class="btn btn-primary"
                      data-open-event-video="${escapeHtml(ev.id)}"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                        <polygon points="8 5 19 12 8 19 8 5"></polygon>
                      </svg>
                      <span>Tonton Hasil</span>
                    </button>`
              }
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderShop() {
    const s = DATA.shop;
    const taglineEl = document.getElementById("shopTagline");
    const scoreEl = document.getElementById("reviewScoreNum");
    const countEl = document.getElementById("reviewCountNum");
    const labelEl = document.getElementById("reviewLabelText");
    const addressEl = document.getElementById("shopAddressText");
    const hoursEl = document.getElementById("shopHoursText");
    const statusEl = document.getElementById("shopOpenStatus");
    const waBtn = document.getElementById("shopWaBtn");
    const igBtn = document.getElementById("shopIgBtn");
    const igLabel = document.getElementById("shopIgLabel");
    const routeBtn = document.getElementById("shopRouteBtn");
    const mapIframe = document.getElementById("shopMapIframe");
    const servicesGrid = document.getElementById("shopServicesGrid");
    const galleryGrid = document.getElementById("shopGalleryGrid");

    if (taglineEl) taglineEl.textContent = s.tagline;
    if (scoreEl) {
      scoreEl.dataset.target = String(s.reviews.score);
      scoreEl.textContent = s.reviews.scoreDisplay;
    }
    if (countEl) {
      countEl.dataset.target = String(s.reviews.count);
      countEl.textContent = String(s.reviews.count);
    }
    if (labelEl) labelEl.textContent = ` ${s.reviews.label}`;
    if (addressEl) addressEl.textContent = s.address;
    if (hoursEl) hoursEl.textContent = `Jam buka: ${s.hours.openLabel} – ${s.hours.closeLabel} WIB`;

    // Hitung status Buka/Tutup otomatis dari jam perangkat pengunjung
    if (statusEl) {
      const now = new Date();
      const currentHour = now.getHours() + now.getMinutes() / 60;
      const isOpen = currentHour >= s.hours.openHour && currentHour < s.hours.closeHour;
      statusEl.textContent = isOpen ? "● Buka Sekarang" : "● Tutup";
      statusEl.classList.toggle("is-open", isOpen);
      statusEl.classList.toggle("is-closed", !isOpen);
    }

    if (waBtn) {
      waBtn.href = `https://wa.me/${s.whatsappNumber}?text=${encodeURIComponent(s.whatsappMessage)}`;
    }
    if (igBtn) igBtn.href = s.instagramUrl;
    if (igLabel) igLabel.textContent = s.instagramHandle;
    if (routeBtn) routeBtn.href = s.mapsRouteUrl;
    if (mapIframe && s.mapsEmbedUrl) mapIframe.src = s.mapsEmbedUrl;

    // 8 Flip Cards Layanan
    if (servicesGrid) {
      servicesGrid.innerHTML = s.services
        .map(
          (svc) => `
          <div
            class="flip-card stagger-card tilt-card"
            tabindex="0"
            role="button"
            aria-pressed="false"
            aria-label="Layanan ${escapeHtml(svc.title)} — ketuk untuk melihat keterangan"
          >
            <div class="flip-card-inner">
              <div class="flip-face flip-front">
                <div class="flip-icon" aria-hidden="true">${SERVICE_ICONS[svc.icon] || SERVICE_ICONS.photo}</div>
                <h4>${escapeHtml(svc.title)}</h4>
                <span class="flip-front-tip">Lihat detail ↻</span>
              </div>
              <div class="flip-face flip-back">
                <h4>${escapeHtml(svc.title)}</h4>
                <p>${escapeHtml(svc.description)}</p>
                ${
                  svc.linkUrl
                    ? `<a href="${escapeHtml(svc.linkUrl)}" target="_blank" rel="noopener" class="flip-back-link" data-flip-link>${escapeHtml(svc.linkLabel || "Lihat Contoh ↗")}</a>`
                    : ""
                }
              </div>
            </div>
          </div>
        `
        )
        .join("");

      servicesGrid.querySelectorAll(".flip-card").forEach((card) => {
        const toggleFlip = (e) => {
          if (e && e.target && e.target.closest("[data-flip-link]")) return;
          const flipped = card.classList.toggle("is-flipped");
          card.setAttribute("aria-pressed", String(flipped));
        };
        card.addEventListener("click", toggleFlip);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            if (e.target && e.target.closest("[data-flip-link]")) return;
            e.preventDefault();
            toggleFlip(e);
          }
        });
      });

      initTiltAndTapEffects(servicesGrid);
    }

    // Bukti Dokumentasi Take Video UKIN PPG Guru (3 foto lapangan + link Reel IG)
    const ukinBlock = document.getElementById("ukinProofBlock");
    const ukinGrid = document.getElementById("ukinProofGrid");
    const ukinTitle = document.getElementById("ukinProofTitle");
    const ukinSubtitle = document.getElementById("ukinProofSubtitle");
    const ukinReelBtn = document.getElementById("ukinReelBtn");

    if (ukinBlock && s.ukinProof && s.ukinProof.photos && s.ukinProof.photos.length) {
      ukinBlock.hidden = false;
      if (ukinTitle) ukinTitle.textContent = s.ukinProof.title;
      if (ukinSubtitle) ukinSubtitle.textContent = s.ukinProof.subtitle;
      if (ukinReelBtn) {
        ukinReelBtn.href = s.ukinProof.reelUrl;
        ukinReelBtn.innerHTML = `<span>${escapeHtml(s.ukinProof.reelLabel)}</span>`;
      }
      if (ukinGrid) {
        ukinGrid.innerHTML = s.ukinProof.photos
          .map(
            (img) => `
            <button
              type="button"
              class="ukin-photo-btn stagger-card"
              data-open-lightbox="ukin"
              data-lightbox-id="${escapeHtml(img.id)}"
              aria-label="Perbesar ${escapeHtml(img.title)}"
            >
              <img
                src="${escapeHtml(img.thumbnail)}"
                alt="${escapeHtml(img.alt)}"
                width="${img.width}"
                height="${img.height}"
                loading="lazy"
              />
              <span class="gallery-item-caption">${escapeHtml(img.title)}</span>
            </button>
          `
          )
          .join("");
      }
    } else if (ukinBlock) {
      ukinBlock.hidden = true;
    }

    // Galeri Hasil Toko (sembunyikan otomatis jika masih kosong)
    const galleryBlock = document.getElementById("shopGalleryBlock");
    if (galleryGrid) {
      if (!s.gallery || !s.gallery.length) {
        if (galleryBlock) galleryBlock.hidden = true;
      } else {
        if (galleryBlock) galleryBlock.hidden = false;
        galleryGrid.innerHTML = s.gallery
          .map(
            (img) => `
            <button
              type="button"
              class="gallery-item-btn stagger-card"
              data-open-lightbox="shop"
              data-lightbox-id="${escapeHtml(img.id)}"
              aria-label="Perbesar ${escapeHtml(img.title)}"
            >
              <img
                src="${escapeHtml(img.thumbnail)}"
                alt="${escapeHtml(img.alt)}"
                width="${img.width}"
                height="${img.height}"
                loading="lazy"
              />
              <span class="gallery-item-caption">${escapeHtml(img.title)}</span>
            </button>
          `
          )
          .join("");
      }
    }
  }

  function renderAboutAndContact() {
    const p = DATA.profile;
    const profileImg = document.getElementById("aboutProfileImg");
    const aboutParagraphs = document.getElementById("aboutParagraphs");
    const toolsContainer = document.getElementById("toolsContainer");
    const statsContainer = document.getElementById("aboutStats");
    const expTimeline = document.getElementById("experienceTimeline");

    if (profileImg) {
      profileImg.src = p.profileImage;
      profileImg.alt = p.profileImageAlt;
    }

    if (aboutParagraphs) {
      aboutParagraphs.innerHTML = p.aboutParagraphs.map((txt) => `<p>${escapeHtml(txt)}</p>`).join("");
    }

    if (toolsContainer) {
      toolsContainer.innerHTML = p.tools
        .map(
          (tool, idx) =>
            `<span class="tool-float-badge" style="--badge-delay: ${(idx * 0.35).toFixed(2)}s">${escapeHtml(tool)}</span>`
        )
        .join("");
    }

    if (statsContainer) {
      statsContainer.innerHTML = p.stats
        .map(
          (st) => `
          <div class="stat-card stagger-card">
            <span class="stat-number count-up" data-target="${Number(st.value)}" data-suffix="${escapeHtml(st.suffix || "")}" data-decimals="0">0</span>
            <span class="stat-label">${escapeHtml(st.label)}</span>
          </div>
        `
        )
        .join("");
    }

    if (expTimeline) {
      expTimeline.innerHTML = DATA.experience
        .map(
          (ex) => `
          <li class="exp-item stagger-card">
            <div class="exp-main">
              <h4>${escapeHtml(ex.title)}</h4>
              <p>${escapeHtml(ex.role)}</p>
            </div>
            <span class="exp-year">${escapeHtml(ex.year)}</span>
          </li>
        `
        )
        .join("");
    }

    // Kontak
    const emailBtn = document.getElementById("contactEmailBtn");
    const emailLabel = document.getElementById("contactEmailLabel");
    const waBtn = document.getElementById("contactWaBtn");
    const waLabel = document.getElementById("contactWaLabel");
    const linkedinBtn = document.getElementById("contactLinkedinBtn");
    const cvBtn = document.getElementById("downloadCvBtn");

    if (emailBtn) emailBtn.href = `mailto:${p.email}`;
    if (emailLabel) emailLabel.textContent = p.email;
    if (waBtn) waBtn.href = `https://wa.me/${p.whatsappNumber}`;
    if (waLabel) waLabel.textContent = p.whatsappDisplay;
    if (linkedinBtn) linkedinBtn.href = p.linkedinUrl;
    if (cvBtn) cvBtn.href = p.cvPath;
  }

  // ==========================================================================
  // 3. LOADING SCREEN (ROKET 3, 2, 1, MAKS 2 DETIK + SKIP)
  // ==========================================================================
  function initLoader() {
    const loader = document.getElementById("loader");
    const countdownEl = document.getElementById("loaderCountdown");
    const skipBtn = document.getElementById("skipLoaderBtn");
    if (!loader) return;

    let finished = false;
    const timers = [];

    function finishLoader(immediate) {
      if (finished) return;
      finished = true;
      timers.forEach((id) => clearTimeout(id));
      if (immediate || prefersReducedMotion) {
        loader.classList.add("is-hidden");
        return;
      }
      loader.classList.add("is-launching");
      setTimeout(() => loader.classList.add("is-hidden"), 450);
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", () => finishLoader(true));
    }

    if (prefersReducedMotion) {
      finishLoader(true);
      return;
    }

    // Total durasi < 2000 ms (3 -> 2 -> 1 -> Lepas landas)
    timers.push(setTimeout(() => { if (countdownEl) countdownEl.textContent = "2"; }, 420));
    timers.push(setTimeout(() => { if (countdownEl) countdownEl.textContent = "1"; }, 840));
    timers.push(setTimeout(() => { if (countdownEl) countdownEl.textContent = "GO!"; }, 1260));
    timers.push(setTimeout(() => finishLoader(false), 1450));
  }

  // ==========================================================================
  // 4. SUARA EFEK WHOOSH (WEB AUDIO API, DEFAULT MATI, TANPA AUTOPLAY)
  // ==========================================================================
  function playWhooshSound() {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const duration = 0.42;
      const sampleRate = audioCtx.sampleRate;
      const buffer = audioCtx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < channel.length; i++) {
        channel[i] = (Math.random() * 2 - 1) * 0.45;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 1.6;
      filter.frequency.setValueAtTime(220, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.16);
      filter.frequency.exponentialRampToValueAtTime(260, audioCtx.currentTime + duration);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.14, audioCtx.currentTime + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
      noise.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Abaikan bila browser memblokir AudioContext
    }
  }

  function initSoundToggle() {
    const btn = document.getElementById("soundToggleBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      btn.setAttribute("aria-pressed", String(soundEnabled));
      btn.setAttribute(
        "aria-label",
        soundEnabled ? "Matikan suara efek ganti tema" : "Aktifkan suara efek ganti tema"
      );
      btn.title = soundEnabled ? "Suara efek tema: Aktif" : "Suara efek tema: Mati";
      if (soundEnabled) playWhooshSound();
    });
  }

  // ==========================================================================
  // 5. GANTI TEMA (ASTRONOT <-> MODE TAISHO) + TRANSISI LINGKARAN 600 MS
  // ==========================================================================
  function applyTheme(theme) {
    currentTheme = theme === "taisho" ? "taisho" : "space";
    document.documentElement.setAttribute("data-theme", currentTheme);

    const toggleBtn = document.getElementById("themeToggleBtn");
    const toggleText = document.getElementById("themeToggleText");
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    if (toggleBtn) {
      const isTaisho = currentTheme === "taisho";
      toggleBtn.setAttribute("aria-pressed", String(isTaisho));
      toggleBtn.setAttribute(
        "aria-label",
        isTaisho ? "Kembali ke Mode Astronot" : "Ganti ke Mode Taisho"
      );
      if (toggleText) {
        toggleText.textContent = isTaisho ? "Mode Astronot" : "Mode Taisho";
      }
    }

    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", currentTheme === "taisho" ? "#141214" : "#070a14");
    }

    try {
      window.localStorage.setItem("moch_sholeh_theme", currentTheme);
    } catch (_) {
      // Abaikan bila localStorage tidak tersedia (mode privat)
    }

    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { theme: currentTheme } }));
  }

  function initThemeSwitcher() {
    let saved = "space";
    try {
      const stored = window.localStorage.getItem("moch_sholeh_theme");
      if (stored === "taisho" || stored === "space") saved = stored;
    } catch (_) {
      saved = "space";
    }
    applyTheme(saved);

    const btn = document.getElementById("themeToggleBtn");
    const overlay = document.getElementById("themeTransition");
    if (!btn) return;

    let isAnimating = false;
    btn.addEventListener("click", () => {
      if (isAnimating) return;
      const nextTheme = currentTheme === "space" ? "taisho" : "space";
      playWhooshSound();

      if (!overlay || prefersReducedMotion) {
        applyTheme(nextTheme);
        return;
      }

      isAnimating = true;
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      overlay.style.setProperty("--tx", `${x}px`);
      overlay.style.setProperty("--ty", `${y}px`);
      overlay.style.background =
        nextTheme === "taisho"
          ? "radial-gradient(circle, #8b1e2d 0%, #0f3d2e 55%, #141214 100%)"
          : "radial-gradient(circle, #22d3ee 0%, #1e1b4b 55%, #070a14 100%)";

      overlay.classList.remove("is-active");
      void overlay.offsetWidth;
      overlay.classList.add("is-active");

      // Ubah tema di pertengahan transisi lingkaran 600 ms
      setTimeout(() => {
        applyTheme(nextTheme);
      }, 280);

      setTimeout(() => {
        overlay.classList.remove("is-active");
        isAnimating = false;
      }, 620);
    });
  }

  // ==========================================================================
  // 6. CANVAS LATAR: 3 LAPIS BINTANG PARALLAX + BINTANG JATUH / SAKURA & API
  // ==========================================================================
  function initBackgroundCanvas() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let stars = [];
    let shootingStars = [];
    let sakuraPetals = [];
    let embers = [];
    let lastShootTime = performance.now();

    // Target offset parallax (mouse di desktop / DeviceOrientation di HP)
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let offsetX = 0;
    let offsetY = 0;

    function buildParticles() {
      const isSmallScreen = width < 768;
      const starMultiplier = isSmallScreen ? 0.45 : 1;

      stars = [];
      const layers = [
        { count: Math.round(55 * starMultiplier), speed: 0.14, size: 1.1, depth: 10 },
        { count: Math.round(40 * starMultiplier), speed: 0.28, size: 1.6, depth: 22 },
        { count: Math.round(25 * starMultiplier), speed: 0.45, size: 2.2, depth: 36 }
      ];

      layers.forEach((layer, layerIdx) => {
        for (let i = 0; i < layer.count; i++) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: layer.size * (0.7 + Math.random() * 0.6),
            alpha: 0.35 + Math.random() * 0.65,
            twinkle: Math.random() * Math.PI * 2,
            speed: layer.speed,
            depth: layer.depth,
            tint: layerIdx === 2 && Math.random() > 0.65 ? "#67e8f9" : "#ffffff"
          });
        }
      });

      const petalCount = isSmallScreen ? 16 : 34;
      sakuraPetals = Array.from({ length: petalCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + Math.random() * 7,
        vx: -0.35 - Math.random() * 0.55,
        vy: 0.55 + Math.random() * 0.95,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.035,
        depth: 14 + Math.random() * 20,
        alpha: 0.45 + Math.random() * 0.45
      }));

      const emberCount = isSmallScreen ? 14 : 28;
      embers = Array.from({ length: emberCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.3 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.35 + Math.random() * 0.7,
        alpha: 0.35 + Math.random() * 0.6,
        pulse: Math.random() * Math.PI * 2,
        depth: 18 + Math.random() * 18
      }));
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
      if (prefersReducedMotion) drawStaticFrame();
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.15,
        y: Math.random() * height * 0.35,
        vx: -(7 + Math.random() * 5),
        vy: 3.5 + Math.random() * 3,
        len: 70 + Math.random() * 65,
        alpha: 1
      });
    }

    function drawStaticFrame() {
      ctx.clearRect(0, 0, width, height);
      if (currentTheme === "space") {
        stars.forEach((st) => {
          ctx.globalAlpha = st.alpha;
          ctx.fillStyle = st.tint;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        sakuraPetals.forEach((pt) => {
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.globalAlpha = pt.alpha;
          ctx.fillStyle = "#f3d5d8";
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.size, pt.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
      ctx.globalAlpha = 1;
    }

    let rafId = null;
    function tick(now) {
      if (!isTabVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      offsetX += (targetOffsetX - offsetX) * 0.06;
      offsetY += (targetOffsetY - offsetY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      if (currentTheme === "space") {
        // 3 lapis bintang parallax
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          st.twinkle += 0.025;
          st.y -= st.speed * 0.22;
          if (st.y < -4) st.y = height + 4;

          const px = (st.x + offsetX * st.depth + width) % width;
          const py = (st.y + offsetY * st.depth + height) % height;
          const a = st.alpha * (0.65 + 0.35 * Math.sin(st.twinkle));

          ctx.globalAlpha = a;
          ctx.fillStyle = st.tint;
          ctx.beginPath();
          ctx.arc(px, py, st.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bintang jatuh acak tiap beberapa detik
        if (now - lastShootTime > 3800 + Math.random() * 2800) {
          spawnShootingStar();
          lastShootTime = now;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const ss = shootingStars[i];
          ss.x += ss.vx;
          ss.y += ss.vy;
          ss.alpha -= 0.018;

          if (ss.alpha <= 0) {
            shootingStars.splice(i, 1);
            continue;
          }

          const grad = ctx.createLinearGradient(
            ss.x,
            ss.y,
            ss.x - ss.vx * (ss.len / 8),
            ss.y - ss.vy * (ss.len / 8)
          );
          grad.addColorStop(0, `rgba(34, 211, 238, ${ss.alpha})`);
          grad.addColorStop(1, "rgba(34, 211, 238, 0)");

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(ss.x - ss.vx * (ss.len / 8), ss.y - ss.vy * (ss.len / 8));
          ctx.stroke();
        }
      } else {
        // Mode Taisho: kelopak sakura & percikan api jatuh pelan
        for (let i = 0; i < sakuraPetals.length; i++) {
          const pt = sakuraPetals[i];
          pt.x += pt.vx + Math.sin(pt.rot) * 0.25;
          pt.y += pt.vy;
          pt.rot += pt.vrot;

          if (pt.y > height + 16) {
            pt.y = -16;
            pt.x = Math.random() * width;
          }
          if (pt.x < -16) pt.x = width + 16;

          const px = pt.x + offsetX * pt.depth;
          const py = pt.y + offsetY * pt.depth;

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(pt.rot);
          ctx.globalAlpha = pt.alpha;
          ctx.fillStyle = "#f2cdd2";
          ctx.beginPath();
          ctx.moveTo(0, -pt.size * 0.5);
          ctx.quadraticCurveTo(pt.size * 0.85, -pt.size * 0.3, pt.size * 0.6, pt.size * 0.55);
          ctx.quadraticCurveTo(0, pt.size * 0.25, -pt.size * 0.6, pt.size * 0.55);
          ctx.quadraticCurveTo(-pt.size * 0.85, -pt.size * 0.3, 0, -pt.size * 0.5);
          ctx.fill();
          ctx.restore();
        }

        for (let i = 0; i < embers.length; i++) {
          const em = embers[i];
          em.pulse += 0.06;
          em.x += em.vx + Math.sin(em.pulse) * 0.2;
          em.y += em.vy;

          if (em.y > height + 10) {
            em.y = -10;
            em.x = Math.random() * width;
          }

          const px = em.x + offsetX * em.depth;
          const py = em.y + offsetY * em.depth;

          ctx.globalAlpha = em.alpha * (0.55 + 0.45 * Math.sin(em.pulse));
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.arc(px, py, em.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (prefersReducedMotion) {
        drawStaticFrame();
        return;
      }
      if (!rafId && isTabVisible) {
        rafId = requestAnimationFrame(tick);
      }
    }

    // Parallax mouse di desktop
    if (isDesktopPointer) {
      window.addEventListener(
        "mousemove",
        (e) => {
          targetOffsetX = (e.clientX / width - 0.5) * 1.6;
          targetOffsetY = (e.clientY / height - 0.5) * 1.6;
        },
        { passive: true }
      );
    } else {
      // Parallax kemiringan HP (DeviceOrientation + izin khusus iOS)
      const handleOrientation = (e) => {
        if (typeof e.gamma === "number" && typeof e.beta === "number") {
          targetOffsetX = Math.max(-1, Math.min(1, e.gamma / 35));
          targetOffsetY = Math.max(-1, Math.min(1, (e.beta - 45) / 45));
        }
      };

      const iosBtn = document.getElementById("iosMotionBtn");
      if (
        typeof window.DeviceOrientationEvent !== "undefined" &&
        typeof window.DeviceOrientationEvent.requestPermission === "function"
      ) {
        if (iosBtn) {
          iosBtn.hidden = false;
          iosBtn.addEventListener("click", () => {
            window.DeviceOrientationEvent.requestPermission()
              .then((res) => {
                if (res === "granted") {
                  window.addEventListener("deviceorientation", handleOrientation, { passive: true });
                  iosBtn.hidden = true;
                }
              })
              .catch(() => {
                iosBtn.hidden = true;
              });
          });
        }
      } else if (typeof window.DeviceOrientationEvent !== "undefined") {
        window.addEventListener("deviceorientation", handleOrientation, { passive: true });
      }
    }

    window.addEventListener("resize", resize);
    window.addEventListener("portfolio:themechange", () => {
      if (prefersReducedMotion) drawStaticFrame();
    });
    document.addEventListener("visibilitychange", () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
    });

    resize();
    startLoop();
  }

  // ==========================================================================
  // 7. KURSOR KUSTOM + JEJAK BINTANG (HANYA DESKTOP MOUSE)
  // ==========================================================================
  function initCustomCursor() {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const cursorEl = document.getElementById("customCursor");
    const trailCanvas = document.getElementById("cursorTrailCanvas");
    if (!cursorEl || !trailCanvas) return;

    const ctx = trailCanvas.getContext("2d");
    if (!ctx) return;

    document.body.classList.add("has-custom-cursor");

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let particles = [];
    let lastSpawn = 0;

    function resizeTrail() {
      trailCanvas.width = window.innerWidth;
      trailCanvas.height = window.innerHeight;
    }
    resizeTrail();
    window.addEventListener("resize", resizeTrail);

    window.addEventListener(
      "mousemove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        const now = performance.now();
        if (now - lastSpawn > 24) {
          particles.push({
            x: mx,
            y: my,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9,
            size: 2 + Math.random() * 2.2,
            alpha: 0.9
          });
          if (particles.length > 26) particles.shift();
          lastSpawn = now;
        }
      },
      { passive: true }
    );

    // Membesar saat hover ke tombol, link, atau kartu
    const interactiveSelector =
      "a, button, input, textarea, .work-card, .flip-card, .gallery-item-btn, [role='button']";

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("iframe")) {
        document.body.classList.add("over-iframe");
      }
      if (e.target.closest(interactiveSelector)) {
        cursorEl.classList.add("is-hover");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("iframe")) {
        document.body.classList.remove("over-iframe");
      }
      if (e.target.closest(interactiveSelector)) {
        cursorEl.classList.remove("is-hover");
      }
    });

    let rafId = null;
    function renderCursor() {
      if (!isTabVisible) {
        rafId = null;
        return;
      }

      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      cursorEl.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

      ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      const trailColor = currentTheme === "taisho" ? "#f3e9d2" : "#22d3ee";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.035;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = trailColor;
        ctx.translate(p.x, p.y);
        // Bintang 4 sudut kecil
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.35, -p.size * 0.35);
        ctx.lineTo(p.size, 0);
        ctx.lineTo(p.size * 0.35, p.size * 0.35);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.35, p.size * 0.35);
        ctx.lineTo(-p.size, 0);
        ctx.lineTo(-p.size * 0.35, -p.size * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(renderCursor);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(renderCursor);
      }
    });

    rafId = requestAnimationFrame(renderCursor);
  }

  // ==========================================================================
  // 8. TYPING EFFECT HERO
  // ==========================================================================
  function initTypingEffect() {
    const el = document.getElementById("typingText");
    const words = DATA.profile.typingRoles || ["Video Editor", "Graphic Designer", "Content Creator"];
    if (!el || !words.length) return;

    if (prefersReducedMotion) {
      el.textContent = words.join(" • ");
      return;
    }

    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function step() {
      if (!isTabVisible) {
        setTimeout(step, 500);
        return;
      }

      const currentWord = words[wordIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = currentWord.slice(0, charIdx);
        if (charIdx === currentWord.length) {
          deleting = true;
          setTimeout(step, 1500);
          return;
        }
        setTimeout(step, 78);
      } else {
        charIdx--;
        el.textContent = currentWord.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 44);
      }
    }

    setTimeout(step, 700);
  }

  // ==========================================================================
  // 9. INTERAKSI ASTRONOT / TOPENG RUBAH (KEPALA, LAMBAI, EASTER EGG 10 KLIK)
  // ==========================================================================
  function initMascotInteractions() {
    const stage = document.getElementById("mascotStage");
    const mascotBtn = document.getElementById("mascotBtn");
    const astroHead = document.getElementById("astroHead");
    const foxHead = document.getElementById("foxHead");
    const contactHeroBtn = document.getElementById("btnHubungiSaya");
    const eggBubble = document.getElementById("easterEggBubble");

    // Kepala mengikuti arah kursor di desktop
    if (isDesktopPointer && !prefersReducedMotion && stage) {
      window.addEventListener(
        "mousemove",
        (e) => {
          const rect = stage.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
          const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
          const transformStr = `translate(${(dx * 6).toFixed(1)}px, ${(dy * 5).toFixed(1)}px) rotate(${(dx * 10).toFixed(1)}deg)`;
          if (astroHead) astroHead.style.transform = transformStr;
          if (foxHead) foxHead.style.transform = transformStr;
        },
        { passive: true }
      );
    }

    // Astronot melambai saat tombol "Hubungi Saya" di-hover / fokus
    if (contactHeroBtn && stage) {
      const startWave = () => stage.classList.add("is-waving");
      const stopWave = () => stage.classList.remove("is-waving");
      contactHeroBtn.addEventListener("mouseenter", startWave);
      contactHeroBtn.addEventListener("mouseleave", stopWave);
      contactHeroBtn.addEventListener("focus", startWave);
      contactHeroBtn.addEventListener("blur", stopWave);
    }

    // Easter egg: klik 10 kali -> berputar & muncul tulisan
    if (mascotBtn && eggBubble) {
      let clicks = 0;
      let hideTimer = null;

      mascotBtn.addEventListener("click", () => {
        clicks++;
        if (clicks >= 10) {
          clicks = 0;
          mascotBtn.classList.remove("is-spinning");
          void mascotBtn.offsetWidth;
          mascotBtn.classList.add("is-spinning");

          eggBubble.classList.add("is-visible");
          clearTimeout(hideTimer);
          hideTimer = setTimeout(() => {
            eggBubble.classList.remove("is-visible");
            mascotBtn.classList.remove("is-spinning");
          }, 4200);
        }
      });
    }
  }

  // ==========================================================================
  // 10. PROGRESS SCROLL ROKET, SMOOTH SCROLL, SCROLLSPY & MENU MOBILE
  // ==========================================================================
  function initNavigationAndRocket() {
    const rocketBtn = document.getElementById("scrollRocketBtn");
    const progressFill = document.getElementById("scrollProgressFill");
    const footerBackTop = document.getElementById("footerBackTop");
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
    const sections = document.querySelectorAll("main > section[id]");

    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }

    if (rocketBtn) rocketBtn.addEventListener("click", scrollToTop);
    if (footerBackTop) footerBackTop.addEventListener("click", scrollToTop);

    // Toggle menu mobile layar penuh
    function setMobileMenu(open) {
      if (!hamburgerBtn || !mobileMenu) return;
      hamburgerBtn.setAttribute("aria-expanded", String(open));
      hamburgerBtn.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      mobileMenu.classList.toggle("is-open", open);
      mobileMenu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    }

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener("click", () => {
        const isOpen = hamburgerBtn.getAttribute("aria-expanded") === "true";
        setMobileMenu(!isOpen);
      });
    }

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("is-open")) {
        setMobileMenu(false);
      }
    });

    // Update roket progress & scrollspy link aktif
    let ticking = false;
    function updateScrollUI() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressFill) {
        progressFill.style.height = `${(progress * 100).toFixed(1)}%`;
      }

      if (rocketBtn) {
        rocketBtn.classList.toggle("is-visible", scrollTop > 180);
        if (window.innerWidth >= 768) {
          // Roket bergerak naik dari 14vh ke 74vh seiring progress scroll
          const bottomVh = 14 + progress * 60;
          rocketBtn.style.bottom = `${bottomVh.toFixed(2)}vh`;
        } else {
          rocketBtn.style.bottom = "20px";
        }
      }

      // Scrollspy: tandai link aktif
      let activeId = "home";
      const offset = window.scrollY + 140;
      sections.forEach((sec) => {
        if (offset >= sec.offsetTop) {
          activeId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === activeId);
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScrollUI);
    updateScrollUI();
  }

  // ==========================================================================
  // 11. TOMBOL MAGNETIK, 3D TILT (DESKTOP) & TAP EFFECT (HP)
  // ==========================================================================
  function initMagneticButtons() {
    if (!isDesktopPointer || prefersReducedMotion) return;

    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  function initTiltAndTapEffects(scope = document) {
    const cards = scope.querySelectorAll(".tilt-card");
    if (!cards.length) return;

    if (isDesktopPointer && !prefersReducedMotion && window.VanillaTilt) {
      window.VanillaTilt.init(Array.from(cards), {
        max: 8,
        speed: 400,
        glare: true,
        "max-glare": 0.14,
        scale: 1.015
      });
    } else if (!isDesktopPointer && !prefersReducedMotion) {
      cards.forEach((card) => {
        card.addEventListener(
          "touchstart",
          () => {
            card.classList.add("is-tapped");
            setTimeout(() => card.classList.remove("is-tapped"), 220);
          },
          { passive: true }
        );
      });
    }
  }

  // ==========================================================================
  // 12. BEFORE / AFTER SLIDER FOTO EDITING
  // ==========================================================================
  function initBeforeAfterSliders(scope = document) {
    scope.querySelectorAll("[data-ba-slider]").forEach((slider) => {
      const range = slider.querySelector(".ba-range");
      const afterWrap = slider.querySelector(".ba-after-wrap");
      const divider = slider.querySelector(".ba-divider");
      if (!range || !afterWrap || !divider) return;

      const update = () => {
        const val = Number(range.value);
        afterWrap.style.clipPath = `inset(0 0 0 ${val}%)`;
        divider.style.left = `${val}%`;
      };

      range.addEventListener("input", update);
      update();
    });
  }

  // ==========================================================================
  // 13. GSAP + SCROLLTRIGGER REVEAL & STAGGER 80 MS + COUNT-UP STATISTIK
  // ==========================================================================
  function initScrollRevealsAndCountUp() {
    // Count-up statistik angka (dari 0 saat masuk layar)
    const countEls = document.querySelectorAll(".count-up");
    if (countEls.length) {
      const animateCount = (el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";

        if (prefersReducedMotion) {
          el.textContent =
            decimals > 0 ? target.toFixed(decimals).replace(".", ",") + suffix : `${target}${suffix}`;
          return;
        }

        const duration = 1200;
        const start = performance.now();
        function frame(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          el.textContent =
            decimals > 0
              ? current.toFixed(decimals).replace(".", ",") + suffix
              : `${Math.round(current)}${suffix}`;
          if (progress < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      };

      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.35 }
        );
        countEls.forEach((el) => obs.observe(el));
      } else {
        countEls.forEach(animateCount);
      }
    }

    // GSAP + ScrollTrigger reveal section (aman: clearProps opacity & transform agar kartu tidak pernah nyangkut pudar)
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;

    window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.utils.toArray(".reveal-up").forEach((el) => {
      window.gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true
          }
        }
      );
    });

    // Animasi stagger kartu per-baris yang aman (tidak pernah menyembunyikan kartu di atas fold)
    const staggerGroups = [
      "#portfolioGrid",
      "#igShowcaseGrid",
      "#managedBrandsGrid",
      "#shopServicesGrid",
      "#shopGalleryGrid",
      "#aboutStats",
      "#experienceTimeline"
    ];

    staggerGroups.forEach((selector) => {
      const parent = document.querySelector(selector);
      if (!parent) return;
      const children = parent.querySelectorAll(".stagger-card");
      if (!children.length) return;

      window.ScrollTrigger.batch(children, {
        start: "top 94%",
        once: true,
        onEnter: (batch) => {
          window.gsap.fromTo(
            batch,
            { y: 22, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        }
      });
    });
  }

  // ==========================================================================
  // 14. MODAL VIDEO (MUAT HANYA SAAT DIKLIK, BERHENTI OTOMATIS SAAT DITUTUP)
  // ==========================================================================
  function initVideoModal() {
    const modal = document.getElementById("videoModal");
    const titleEl = document.getElementById("videoModalTitle");
    const bodyEl = document.getElementById("videoModalBody");
    const descEl = document.getElementById("videoModalDesc");
    const closeBtn = document.getElementById("closeVideoModal");
    if (!modal || !bodyEl) return;

    let lastTrigger = null;

    function openVideo({ title, description, videoType, videoSrc }) {
      lastTrigger = document.activeElement;
      if (titleEl) titleEl.textContent = title || "Video";
      if (descEl) descEl.textContent = description || "";

      bodyEl.innerHTML = "";
      const parsed = parseVideoEmbed(videoType, videoSrc);

      if (!parsed) {
        bodyEl.innerHTML = `
          <div class="video-empty-state">
            <strong>Tautan video belum diisi</strong>
            <p>Buka file <code>data.js</code> lalu isi properti <code>videoSrc</code> dengan link YouTube, Google Drive, atau path file <code>.mp4</code> lokal Anda.</p>
          </div>
        `;
      } else if (parsed.kind === "mp4") {
        const video = document.createElement("video");
        video.src = parsed.url;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        bodyEl.appendChild(video);
      } else {
        const iframe = document.createElement("iframe");
        iframe.src = parsed.url;
        iframe.title = title || "Pemutar video";
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        bodyEl.appendChild(iframe);
      }

      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeVideo() {
      if (modal.hidden) return;
      // Hapus iframe/video agar pemutaran berhenti otomatis
      bodyEl.innerHTML = "";
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    document.addEventListener("click", (e) => {
      const workBtn = e.target.closest("[data-open-video]");
      if (workBtn) {
        const item = DATA.portfolio.find((w) => w.id === workBtn.dataset.openVideo);
        if (item) openVideo(item);
        return;
      }

      const eventBtn = e.target.closest("[data-open-event-video]");
      if (eventBtn) {
        const ev = DATA.events.find((x) => x.id === eventBtn.dataset.openEventVideo);
        if (ev) {
          openVideo({
            title: `${ev.name} — ${ev.role}`,
            description: ev.task,
            videoType: ev.videoType,
            videoSrc: ev.videoSrc
          });
        }
        return;
      }

      if (e.target.closest("[data-close-modal='video']")) {
        closeVideo();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeVideo);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeVideo();
    });
  }

  // ==========================================================================
  // 15. LIGHTBOX GAMBAR (NEXT / PREV, ESC, KLIK LUAR, SWIPE MOBILE)
  // ==========================================================================
  function initLightbox() {
    const modal = document.getElementById("lightboxModal");
    const imgEl = document.getElementById("lightboxImg");
    const titleEl = document.getElementById("lightboxTitle");
    const descEl = document.getElementById("lightboxDesc");
    const counterEl = document.getElementById("lightboxCounter");
    const closeBtn = document.getElementById("closeLightbox");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    const figureEl = document.getElementById("lightboxFigure");
    if (!modal || !imgEl) return;

    let currentList = [];
    let currentIndex = 0;
    let lastTrigger = null;

    function showSlide(index) {
      if (!currentList.length) return;
      currentIndex = (index + currentList.length) % currentList.length;
      const item = currentList[currentIndex];
      imgEl.src = item.fullImage || item.thumbnail;
      imgEl.alt = item.alt || item.title;
      imgEl.width = item.width || 600;
      imgEl.height = item.height || 450;
      if (titleEl) titleEl.textContent = item.title || "";
      if (descEl) descEl.textContent = item.description || "";
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${currentList.length}`;
    }

    function openLightbox(group, itemId) {
      lastTrigger = document.activeElement;
      if (group === "shop") {
        currentList = DATA.shop.gallery;
      } else if (group === "ukin") {
        currentList = (DATA.shop.ukinProof && DATA.shop.ukinProof.photos) || [];
      } else {
        currentList = DATA.portfolio.filter((item) => item.type === "image");
      }
      const idx = currentList.findIndex((i) => i.id === itemId);
      showSlide(idx >= 0 ? idx : 0);

      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-lightbox]");
      if (btn) {
        openLightbox(btn.dataset.openLightbox, btn.dataset.lightboxId);
        return;
      }
      if (e.target.closest("[data-close-modal='lightbox']")) {
        closeLightbox();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
      else if (e.key === "ArrowRight") showSlide(currentIndex + 1);
    });

    // Dukungan swipe kiri / kanan di mobile
    if (figureEl) {
      let touchStartX = 0;
      figureEl.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );
      figureEl.addEventListener(
        "touchend",
        (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            showSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
          }
        },
        { passive: true }
      );
    }
  }

  // ==========================================================================
  // 16. FORM KONTAK (VALIDASI, FORMSPREE / MAILTO & ANIMASI ROKET SUKSES)
  // ==========================================================================
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("inputName");
    const emailInput = document.getElementById("inputEmail");
    const msgInput = document.getElementById("inputMessage");
    const errName = document.getElementById("errorName");
    const errEmail = document.getElementById("errorEmail");
    const errMsg = document.getElementById("errorMessage");
    const submitBtn = document.getElementById("contactSubmitBtn");
    const successBox = document.getElementById("formSuccess");
    const successText = document.getElementById("formSuccessText");

    function showSuccess(message) {
      if (!successBox) return;
      if (successText) successText.textContent = message;
      successBox.hidden = false;
      const rocket = successBox.querySelector(".success-rocket-anim");
      if (rocket) {
        rocket.style.animation = "none";
        void rocket.offsetWidth;
        rocket.style.animation = "";
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errName) errName.textContent = "";
      if (errEmail) errEmail.textContent = "";
      if (errMsg) errMsg.textContent = "";
      if (successBox) successBox.hidden = true;

      const name = (nameInput.value || "").trim();
      const email = (emailInput.value || "").trim();
      const message = (msgInput.value || "").trim();
      let valid = true;

      if (name.length < 2) {
        if (errName) errName.textContent = "Mohon masukkan nama Anda (minimal 2 karakter).";
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errEmail) errEmail.textContent = "Mohon masukkan alamat email yang valid.";
        valid = false;
      }

      if (message.length < 10) {
        if (errMsg) errMsg.textContent = "Mohon tuliskan pesan minimal 10 karakter.";
        valid = false;
      }

      if (!valid) return;

      const endpoint = (DATA.profile.contactForm && DATA.profile.contactForm.formspreeEndpoint || "").trim();

      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message })
          });
          if (!res.ok) throw new Error("Gagal mengirim via Formspree");
          form.reset();
          showSuccess("Pesan Anda berhasil terkirim ke inbox Moch Sholeh!");
        } catch (_) {
          // Fallback ke mailto bila Formspree gagal
          const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
          const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
          window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
          showSuccess("Aplikasi email dibuka untuk mengirim pesan Anda.");
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        // Mode mailto langsung bila endpoint Formspree belum diisi
        const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
        const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
        form.reset();
        showSuccess("Aplikasi email Anda dibuka. Silakan tekan kirim untuk menyelesaikan.");
      }
    });
  }

  // ==========================================================================
  // 17. INISIALISASI UTAMA
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    hydrateProfileAndHero();
    renderPortfolioFilters();
    renderPortfolioGrid("Semua", false);
    renderInstagramShowcase();
    renderManagedAccounts();
    renderEvents();
    renderShop();
    renderAboutAndContact();

    // Jeda video latar saat tab tidak aktif agar hemat performa
    document.addEventListener("visibilitychange", () => {
      document.querySelectorAll("video.card-preview-video, #showreelVideo").forEach((vid) => {
        if (document.hidden) vid.pause();
        else if (vid.id === "showreelVideo" && vid.src) vid.play().catch(() => {});
      });
    });

    initLoader();
    initSoundToggle();
    initThemeSwitcher();
    initBackgroundCanvas();
    initCustomCursor();
    initTypingEffect();
    initMascotInteractions();
    initNavigationAndRocket();
    initMagneticButtons();
    initScrollRevealsAndCountUp();
    initVideoModal();
    initLightbox();
    initContactForm();
  });
})();
