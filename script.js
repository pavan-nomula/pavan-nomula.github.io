/* ==========================================================================
   PORTFOLIO INTERACTIVITY & TASTEFUL MOTION
   ========================================================================== */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // ------------------------------------------------------------------------
  // 1. Hydrate DOM from PORTFOLIO_DATA (easy data editing in one place)
  // ------------------------------------------------------------------------
  function hydrateContent() {
    const { profile, stackStrip, about, projects, services, experience, certifications, achievements, testimonial, socials } = data;

    // Profile & Hero
    document.title = `${profile.fullName || profile.name} — EEE, EV Powertrain & Embedded IoT Portfolio`;
    setText("preloaderMonogram", profile.monogram);
    setText("brandMark", profile.monogram);
    setText("brandName", profile.name);
    setText("heroAvailability", profile.availability);
    setText("heroSubtitle", profile.subtitle);
    setText("heroLocation", profile.location);
    setText("heroRole", profile.role);
    setText("heroVisualCaption", profile.visualCaption);
    const portraitImg = document.getElementById("heroPortraitImg");
    if (portraitImg && profile.portraitImage) {
      portraitImg.src = encodeURI(profile.portraitImage);
      if (profile.portraitAlt) portraitImg.alt = profile.portraitAlt;
    }
    setText("contactEmail", profile.email);
    setText("footerCopy", `© ${profile.year} ${profile.name}. Crafted with precision.`);

    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) {
      heroTitle.innerHTML = profile.title.replace(
        /<span>(.*?)<\/span>/g,
        '<span class="text-gradient">$1</span>'
      );
    }

    if (profile.heroStats?.[0]) {
      setText("heroStatOneVal", profile.heroStats[0].value);
      setText("heroStatOneLbl", profile.heroStats[0].label);
    }
    if (profile.heroStats?.[1]) {
      setText("heroStatTwoVal", profile.heroStats[1].value);
      setText("heroStatTwoLbl", profile.heroStats[1].label);
    }

    // Marquee Strip (duplicated twice for seamless infinite scroll)
    const marquee = document.getElementById("stackMarquee");
    if (marquee) {
      const itemsHtml = stackStrip.map((item) => `<span class="marquee-item">${escapeHtml(item)}</span>`).join("");
      marquee.innerHTML = itemsHtml + itemsHtml;
    }

    // About & Skills
    setText("aboutLead", about.lead);
    setText("aboutBody", about.body);

    const skillGroups = document.getElementById("skillGroups");
    if (skillGroups) {
      skillGroups.innerHTML = about.skills
        .map(
          (group) => `
          <div>
            <div class="skill-group__title">${escapeHtml(group.group)}</div>
            <div class="pill-list">
              ${group.items.map((skill) => `<span class="pill">${escapeHtml(skill)}</span>`).join("")}
            </div>
          </div>`
        )
        .join("");
    }

    // Animated Metrics Grid
    const metricsGrid = document.getElementById("metricsGrid");
    if (metricsGrid) {
      metricsGrid.innerHTML = about.metrics
        .map(
          (m, idx) => `
          <div class="metric-box card-surface reveal" data-delay="${idx % 4}" data-spotlight>
            <div class="metric-box__value" data-count="${m.value}" data-suffix="${escapeHtml(m.suffix)}">0${escapeHtml(m.suffix)}</div>
            <div class="metric-box__label">${escapeHtml(m.label)}</div>
          </div>`
        )
        .join("");
    }

    // Project Filters & Cards
    const categories = ["All", ...new Set(projects.map((p) => p.category))];
    const filtersEl = document.getElementById("projectFilters");
    if (filtersEl) {
      filtersEl.innerHTML = categories
        .map(
          (cat, i) => `
          <button
            class="filter-pill ${i === 0 ? "is-active" : ""}"
            type="button"
            role="tab"
            aria-selected="${i === 0 ? "true" : "false"}"
            data-filter="${escapeHtml(cat)}"
          >${escapeHtml(cat)}</button>`
        )
        .join("");
    }

    renderProjects("All");

    // Services
    const servicesGrid = document.getElementById("servicesGrid");
    if (servicesGrid) {
      servicesGrid.innerHTML = services
        .map(
          (srv, idx) => `
          <article class="service-card card-surface reveal" data-delay="${idx % 3}" data-spotlight>
            <span class="service-card__num">${escapeHtml(srv.index)}</span>
            <h3 class="service-card__title">${escapeHtml(srv.title)}</h3>
            <p class="service-card__desc">${escapeHtml(srv.description)}</p>
          </article>`
        )
        .join("");
    }

    // Experience Timeline
    const timeline = document.getElementById("experienceTimeline");
    if (timeline) {
      timeline.innerHTML = experience
        .map(
          (exp, expIdx) => `
          <article class="timeline-item card-surface reveal" data-spotlight>
            <div class="timeline-item__head">
              <div>
                <h3 class="timeline-item__role">${escapeHtml(exp.role)}</h3>
                <span class="timeline-item__company">${escapeHtml(exp.company)}</span>
              </div>
              <span class="timeline-item__period">${escapeHtml(exp.period)}</span>
            </div>
            <p class="timeline-item__summary">${escapeHtml(exp.summary)}</p>
            ${
              Array.isArray(exp.certificates) && exp.certificates.length > 0
                ? `<div class="cert-strip">
                    ${exp.certificates
                      .map(
                        (cert, certIdx) => `
                        <button
                          type="button"
                          class="cert-chip"
                          data-exp-idx="${expIdx}"
                          data-cert-idx="${certIdx}"
                        >
                          <span class="cert-chip__thumb">
                            <img src="${escapeHtml(encodeURI(cert.src))}" alt="${escapeHtml(cert.label)}" loading="lazy" decoding="async" />
                          </span>
                          <span class="cert-chip__info">
                            <span class="cert-chip__title">${escapeHtml(cert.label)}</span>
                            <span class="cert-chip__meta">${escapeHtml(cert.certId ? `ID: ${cert.certId}` : cert.meta || "Verified")} • ${escapeHtml(cert.issued)}</span>
                          </span>
                          <span class="cert-chip__action" aria-hidden="true">View ↗</span>
                        </button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </article>`
        )
        .join("");

      timeline.querySelectorAll("[data-exp-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openCertificateModal(Number(btn.dataset.expIdx), Number(btn.dataset.certIdx));
        });
      });
    }

    // Certifications Grid
    const certsGrid = document.getElementById("certificationsGrid");
    if (certsGrid && Array.isArray(certifications)) {
      certsGrid.innerHTML = certifications
        .map(
          (cert, idx) => `
          <article class="cert-card card-surface reveal" data-cert-card-idx="${idx}" data-delay="${idx % 3}" data-spotlight tabindex="0">
            <div class="cert-card__cover">
              <span class="cert-card__period">${escapeHtml(cert.period)}</span>
              <img class="cert-card__img" src="${escapeHtml(encodeURI(cert.image))}" alt="${escapeHtml(cert.title)}" loading="lazy" decoding="async" />
              <div class="project-card__scrim" aria-hidden="true"></div>
            </div>
            <div class="cert-card__body">
              <div class="cert-card__top">
                <span class="achievement-card__badge">${escapeHtml(cert.badge)}</span>
                <span class="cert-card__action" aria-hidden="true">View ↗</span>
              </div>
              <h3 class="cert-card__title">${escapeHtml(cert.title)}</h3>
              <p class="cert-card__issuer">${escapeHtml(cert.issuer)}</p>
              <p class="cert-card__meta">${escapeHtml(cert.meta)}</p>
            </div>
          </article>`
        )
        .join("");

      certsGrid.querySelectorAll("[data-cert-card-idx]").forEach((card) => {
        card.addEventListener("click", () => {
          openCertificationCardModal(Number(card.dataset.certCardIdx));
        });
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openCertificationCardModal(Number(card.dataset.certCardIdx));
          }
        });
      });
    }

    // Achievements Grid
    const achievementsGrid = document.getElementById("achievementsGrid");
    if (achievementsGrid && Array.isArray(achievements)) {
      achievementsGrid.innerHTML = achievements
        .map(
          (item, idx) => `
          <article class="achievement-card card-surface reveal" data-delay="${idx % 3}" data-spotlight>
            <div class="achievement-card__top">
              <span class="achievement-card__badge">${escapeHtml(item.badge)}</span>
              <span class="mono-label">${escapeHtml(item.year)}</span>
            </div>
            <h3 class="achievement-card__title">${escapeHtml(item.title)}</h3>
            <p class="achievement-card__desc">${escapeHtml(item.description)}</p>
          </article>`
        )
        .join("");
    }

    // Testimonial / Patent Highlight
    setText("testimonialQuote", testimonial.quote);
    setText("testimonialAuthor", testimonial.author);
    setText("testimonialRole", testimonial.role);

    // Social Links
    const socialLinks = document.getElementById("socialLinks");
    if (socialLinks) {
      socialLinks.innerHTML = socials
        .map(
          (s) => `
          <a class="social-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(s.label)}
          </a>`
        )
        .join("");
    }
  }

  function renderProjects(category) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const list =
      category === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === category);

    grid.innerHTML = list
      .map(
        (proj, idx) => `
        <article class="project-card card-surface reveal is-visible" data-project-id="${escapeHtml(proj.id)}" data-delay="${idx % 2}" data-spotlight tabindex="0">
          <div class="project-card__cover cover--${escapeHtml(proj.accent || "emerald")} ${proj.image ? "project-card__cover--photo" : ""}">
            ${
              Array.isArray(proj.gallery) && proj.gallery.length > 1
                ? `<span class="project-card__badge">${proj.gallery.length} Diagrams</span>`
                : ""
            }
            <span class="project-card__year">${escapeHtml(proj.year)}</span>
            ${
              proj.image
                ? `<img class="project-card__img" src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" loading="lazy" decoding="async" />
                   <div class="project-card__scrim" aria-hidden="true"></div>`
                : `<div class="project-card__glyph" aria-hidden="true">
                    <div class="glyph-bars">
                      <span style="height: 45%"></span>
                      <span style="height: 78%"></span>
                      <span style="height: 62%"></span>
                      <span style="height: 95%"></span>
                      <span style="height: 70%"></span>
                    </div>
                    <div class="glyph-lines">
                      <span></span>
                      <span></span>
                    </div>
                  </div>`
            }
          </div>
          <div class="project-card__body">
            <div class="project-card__top">
              <span class="project-card__cat">${escapeHtml(proj.category)}</span>
              <svg class="project-card__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7V16" />
              </svg>
            </div>
            <h3 class="project-card__title">${escapeHtml(proj.title)}</h3>
            <p class="project-card__summary">${escapeHtml(proj.summary)}</p>
            <div class="pill-list">
              ${proj.tags.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    attachSpotlights();
  }

  // ------------------------------------------------------------------------
  // 2. Smooth, Fast Preloader Sequence (~1.1s)
  // ------------------------------------------------------------------------
  function runPreloader() {
    const preloader = document.getElementById("preloader");
    const percentEl = document.getElementById("preloaderPercent");
    const barEl = document.getElementById("preloaderBar");
    const ringEl = document.querySelector(".preloader__progress");

    if (!preloader) {
      document.body.classList.remove("is-loading");
      triggerHeroReveals();
      return;
    }

    const circumference = 176;
    const duration = 950;
    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      // Ease out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);

      if (percentEl) percentEl.textContent = `${String(pct).padStart(2, "0")}%`;
      if (barEl) barEl.style.width = `${pct}%`;
      if (ringEl) ringEl.style.strokeDashoffset = String(circumference - (circumference * pct) / 100);

      if (raw < 1) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          preloader.classList.add("is-done");
          document.body.classList.remove("is-loading");
          triggerHeroReveals();
        }, 160);
      }
    }

    requestAnimationFrame(frame);
  }

  function triggerHeroReveals() {
    document.querySelectorAll("#hero .reveal").forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal & Metric Counters
  // ------------------------------------------------------------------------
  function initScrollObservers() {
    const revealEls = document.querySelectorAll(".reveal:not(#hero .reveal)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const countTarget = entry.target.querySelector("[data-count]");
            if (countTarget) animateCounter(countTarget);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  // ------------------------------------------------------------------------
  // 4. Subtle Ambient Mouse Spotlight & Card Borders
  // ------------------------------------------------------------------------
  function attachSpotlights() {
    document.querySelectorAll("[data-spotlight]").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    if (!glow || window.matchMedia("(pointer: coarse)").matches) return;

    window.addEventListener(
      "mousemove",
      (e) => {
        glow.style.opacity = "1";
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      glow.style.opacity = "0";
    });
  }

  // ------------------------------------------------------------------------
  // 5. Sticky Header, Active Section Highlight & Mobile Menu
  // ------------------------------------------------------------------------
  function initNavigation() {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    const navLinks = document.querySelectorAll(".nav__link");
    const sections = document.querySelectorAll("main section[id]");

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);

        let currentId = "";
        sections.forEach((sec) => {
          const top = sec.offsetTop - 160;
          if (window.scrollY >= top) currentId = sec.id;
        });

        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("is-active", href === `#${currentId}`);
        });
      },
      { passive: true }
    );

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("is-open");
        menuToggle.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        mobileNav.setAttribute("aria-hidden", String(!open));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("is-open");
          menuToggle.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.setAttribute("aria-hidden", "true");
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 6. Project Filtering & Detail Modal
  // ------------------------------------------------------------------------
  function initProjectInteractions() {
    const filtersEl = document.getElementById("projectFilters");
    if (filtersEl) {
      filtersEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        filtersEl.querySelectorAll("[data-filter]").forEach((pill) => {
          const active = pill === btn;
          pill.classList.toggle("is-active", active);
          pill.setAttribute("aria-selected", String(active));
        });
        renderProjects(btn.dataset.filter);
      });
    }

    const grid = document.getElementById("projectsGrid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const card = e.target.closest("[data-project-id]");
        if (card) openProjectModal(card.dataset.projectId);
      });
      grid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const card = e.target.closest("[data-project-id]");
          if (card) {
            e.preventDefault();
            openProjectModal(card.dataset.projectId);
          }
        }
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  function openCertificateModal(expIdx, certIdx) {
    const exp = data.experience[expIdx];
    if (!exp || !Array.isArray(exp.certificates) || !exp.certificates[certIdx]) return;

    const certs = exp.certificates;
    const selected = certs[certIdx];
    const pseudoProject = {
      id: `cert-${expIdx}`,
      category: exp.credentialType || "INTERNSHIP CREDENTIAL",
      year: selected.issued,
      title: exp.role,
      summary: `${exp.company} — ${exp.summary}`,
      metrics: Array.isArray(exp.metrics) ? exp.metrics : undefined,
      gallery: certs.map((c) => ({
        label: c.label,
        src: encodeURI(c.src)
      })),
      initialGalleryIndex: certIdx,
      highlights: certs.map(
        (c) => `${c.title} (${c.issuer})${c.certId ? ` — Certificate ID: ${c.certId}` : c.meta ? ` — ${c.meta}` : ""} • Issued: ${c.issued}`
      ),
      tags: [exp.period, ...certs.map((c) => c.label)],
      accent: "emerald",
      liveUrl: "#contact",
      repoUrl: "#contact"
    };

    openModalWithData(pseudoProject);
  }

  function openCertificationCardModal(certIdx) {
    const cert = Array.isArray(data.certifications) ? data.certifications[certIdx] : null;
    if (!cert) return;

    openModalWithData({
      id: cert.id,
      category: cert.credentialType || "VERIFIED CERTIFICATION",
      year: cert.period,
      title: cert.title,
      summary: `${cert.issuer} — ${cert.summary}`,
      metrics: Array.isArray(cert.metrics) ? cert.metrics : undefined,
      gallery: [
        {
          label: cert.badge,
          src: encodeURI(cert.image)
        }
      ],
      highlights: cert.highlights || [cert.meta],
      tags: cert.tags || [cert.period, cert.issuer],
      accent: "emerald",
      liveUrl: "#contact",
      repoUrl: "#contact"
    });
  }

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj) return;
    openModalWithData(proj);
  }

  function openModalWithData(proj) {
    const modal = document.getElementById("projectModal");
    if (!proj || !modal) return;

    const cover = document.getElementById("modalCover");
    const galleryBar = document.getElementById("modalGalleryBar");
    const gallery = Array.isArray(proj.gallery) && proj.gallery.length > 0
      ? proj.gallery
      : proj.image
      ? [{ label: "Project Preview", src: proj.image }]
      : [];

    const initialIdx = Number.isInteger(proj.initialGalleryIndex) ? proj.initialGalleryIndex : 0;

    function renderModalImage(src, label) {
      if (!cover) return;
      cover.className = `modal__cover cover--${proj.accent || "emerald"} ${src ? "modal__cover--photo" : ""}`;
      cover.innerHTML = src
        ? `<img class="modal__cover-img" src="${escapeHtml(src)}" alt="${escapeHtml(proj.title)} — ${escapeHtml(label)}" decoding="async" />`
        : "";
    }

    if (gallery.length > 0) {
      const startItem = gallery[initialIdx] || gallery[0];
      renderModalImage(startItem.src, startItem.label);
    } else {
      renderModalImage("", "");
    }

    if (galleryBar) {
      if (gallery.length > 0) {
        const startItem = gallery[initialIdx] || gallery[0];
        galleryBar.hidden = false;
        const tabsHtml = gallery.length > 1
          ? `<div class="modal__gallery-tabs">
              ${gallery
                .map(
                  (item, i) => `
                  <button
                    type="button"
                    class="filter-pill ${i === initialIdx ? "is-active" : ""}"
                    data-gallery-idx="${i}"
                  >${escapeHtml(item.label)}</button>`
                )
                .join("")}
             </div>`
          : `<span class="mono-label">${escapeHtml(startItem.label)}</span>`;

        galleryBar.innerHTML = `
          ${tabsHtml}
          <a class="modal__full-link" id="modalFullLink" href="${escapeHtml(startItem.src)}" target="_blank" rel="noopener noreferrer">
            Open Full Resolution ↗
          </a>
        `;

        galleryBar.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.galleryIdx);
            const selected = gallery[idx];
            if (!selected) return;
            galleryBar.querySelectorAll("[data-gallery-idx]").forEach((b) => b.classList.toggle("is-active", b === btn));
            renderModalImage(selected.src, selected.label);
            const fullLink = document.getElementById("modalFullLink");
            if (fullLink) fullLink.href = selected.src;
          });
        });
      } else {
        galleryBar.hidden = true;
        galleryBar.innerHTML = "";
      }
    }

    setText("modalCategory", proj.category);
    setText("modalYear", proj.year);
    setText("modalTitle", proj.title);
    setText("modalDesc", proj.summary);

    const metricsEl = document.getElementById("modalMetrics");
    if (metricsEl) {
      if (Array.isArray(proj.metrics) && proj.metrics.length > 0) {
        metricsEl.hidden = false;
        metricsEl.innerHTML = proj.metrics
          .map(
            (m) => `
            <div class="modal__metric">
              <span class="modal__metric-val">${escapeHtml(m.value)}</span>
              <span class="modal__metric-lbl">${escapeHtml(m.label)}</span>
            </div>`
          )
          .join("");
      } else {
        metricsEl.hidden = true;
        metricsEl.innerHTML = "";
      }
    }

    const highlightsEl = document.getElementById("modalHighlights");
    if (highlightsEl) {
      highlightsEl.innerHTML = proj.highlights
        .map((item) => `<div class="modal__highlight-item">${escapeHtml(item)}</div>`)
        .join("");
    }

    const scopeEl = document.getElementById("modalScope");
    if (scopeEl) {
      if (proj.scope) {
        scopeEl.hidden = false;
        const label = proj.scopeLabel || "SCOPE & LIMITATIONS";
        scopeEl.innerHTML = `<span class="mono-label">${escapeHtml(label)}</span><p>${escapeHtml(proj.scope)}</p>`;
      } else {
        scopeEl.hidden = true;
        scopeEl.innerHTML = "";
      }
    }

    const tagsEl = document.getElementById("modalTags");
    if (tagsEl) {
      tagsEl.innerHTML = proj.tags.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("");
    }

    const actionsEl = document.getElementById("modalActions");
    if (actionsEl) {
      const buttons = [];
      if (proj.liveUrl && proj.liveUrl !== "#contact") {
        buttons.push(`<a href="${escapeHtml(proj.liveUrl)}" class="btn btn--primary btn--sm" target="_blank" rel="noopener noreferrer">Live Preview</a>`);
      }
      if (proj.repoUrl && proj.repoUrl !== "#contact") {
        buttons.push(`<a href="${escapeHtml(proj.repoUrl)}" class="btn btn--ghost btn--sm" target="_blank" rel="noopener noreferrer">Source Code</a>`);
      }
      if (buttons.length === 0) {
        buttons.push(`<a href="#contact" class="btn btn--primary btn--sm" data-close-modal>Discuss This Project</a>`);
      }
      actionsEl.innerHTML = buttons.join("");
      actionsEl.querySelectorAll("[data-close-modal]").forEach((el) => {
        el.addEventListener("click", closeProjectModal);
      });
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  // ------------------------------------------------------------------------
  // 7. Copy Email & Contact Form (Email via Web3Forms + WhatsApp Choice)
  // ------------------------------------------------------------------------
  function initContactActions() {
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = data.profile.email;
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied ${email} to clipboard`);
        } catch {
          showToast(`Email: ${email}`);
        }
      });
    }

    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("contactSubmitBtn");
    const sendOptions = document.getElementById("sendOptions");
    const cancelOptionsBtn = document.getElementById("cancelSendOptions");
    const emailBtn = document.getElementById("sendViaEmailBtn");
    const whatsappLink = document.getElementById("sendViaWhatsappLink");

    if (!form) return;

    function getFormPayload() {
      const fd = new FormData(form);
      return {
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        subject: String(fd.get("subject") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        botcheck: Boolean(fd.get("botcheck"))
      };
    }

    function updateWhatsappHref() {
      if (!whatsappLink) return;
      const { name, email, subject, message } = getFormPayload();
      const phone = data.profile.whatsappNumber || "918179684997";
      const text = `Hi Pavan,\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
      whatsappLink.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    }

    function hideChooser() {
      if (sendOptions) sendOptions.hidden = true;
      if (submitBtn) submitBtn.hidden = false;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      updateWhatsappHref();
      if (submitBtn) submitBtn.hidden = true;
      if (sendOptions) sendOptions.hidden = false;
    });

    form.addEventListener("input", () => {
      if (sendOptions && !sendOptions.hidden) {
        updateWhatsappHref();
      }
    });

    if (cancelOptionsBtn) {
      cancelOptionsBtn.addEventListener("click", hideChooser);
    }

    if (whatsappLink) {
      whatsappLink.addEventListener("click", (e) => {
        if (!form.checkValidity()) {
          e.preventDefault();
          form.reportValidity();
          return;
        }
        updateWhatsappHref();
        showToast("Opening WhatsApp with your message...");
        setTimeout(() => {
          form.reset();
          hideChooser();
        }, 200);
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", async () => {
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        const payload = getFormPayload();
        if (payload.botcheck) return;

        const labelEl = emailBtn.querySelector("span");
        const originalText = labelEl ? labelEl.textContent : "Send via Email";
        emailBtn.disabled = true;
        if (labelEl) labelEl.textContent = "Sending...";

        try {
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              access_key: data.profile.web3formsKey,
              subject: `[Portfolio] ${payload.subject}`,
              from_name: payload.name,
              name: payload.name,
              email: payload.email,
              replyto: payload.email,
              message: payload.message
            })
          });

          const result = await response.json();
          if (response.ok && result.success) {
            form.reset();
            hideChooser();
            showToast("Message sent directly to Pavan's Gmail!");
          } else {
            showToast(result.message || "Could not send email. Try WhatsApp or copy email.");
          }
        } catch {
          showToast("Network error. Please try WhatsApp or copy email directly.");
        } finally {
          emailBtn.disabled = false;
          if (labelEl) labelEl.textContent = originalText;
        }
      });
    }
  }

  // ------------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------------
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // Boot
  hydrateContent();
  attachSpotlights();
  initCursorGlow();
  initNavigation();
  initScrollObservers();
  initProjectInteractions();
  initContactActions();
  runPreloader();
})();
