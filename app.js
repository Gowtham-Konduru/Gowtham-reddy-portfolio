/**
 * Gowtham Reddy — Portfolio Interactive Logic
 * Pure vanilla JavaScript (no AI APIs, deterministic client-side logic).
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* -------------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* -------------------------------------------------------------------------
     Preloader
  ------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = $("#preloader");
    if (!preloader) return;
    const hide = () => preloader.classList.add("is-done");
    if (prefersReduced) {
      hide();
      return;
    }
    window.addEventListener("load", () => setTimeout(hide, 450));
    setTimeout(hide, 1400); // Safety fallback
  }

  /* -------------------------------------------------------------------------
     Theme Toggle (Dark default / Light)
  ------------------------------------------------------------------------- */
  function initTheme() {
    const root = document.documentElement;
    const btn = $("#theme-toggle");
    const saved = localStorage.getItem("gr-theme");
    const initial = saved === "light" ? "light" : "dark";
    root.setAttribute("data-theme", initial);

    function updateIcon(theme) {
      if (!btn) return;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon"}"></i>`;
      refreshIcons();
    }

    updateIcon(initial);

    if (btn) {
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("gr-theme", next);
        updateIcon(next);
      });
    }
  }

  /* -------------------------------------------------------------------------
     Render Sections from data.js
  ------------------------------------------------------------------------- */
  function renderQuickFacts() {
    const target = $("#quick-facts");
    if (!target) return;
    target.innerHTML = data.profile.quickFacts
      .map(
        (fact) => `
        <div class="stat-box">
          <strong>${escapeHtml(fact.value)}</strong>
          <span>${escapeHtml(fact.label)}</span>
        </div>`
      )
      .join("");
  }

  function renderSkills(filter = "All") {
    const grid = $("#skills-grid");
    if (!grid) return;
    const items =
      filter === "All"
        ? data.skills
        : data.skills.filter((s) => s.category === filter);

    grid.innerHTML = items
      .map(
        (skill, i) => `
        <article class="glass-card skill-card accent-${escapeHtml(skill.accent)} reveal is-visible" style="transition-delay:${Math.min(i * 35, 220)}ms">
          <div class="skill-card-head">
            <div class="skill-icon"><i data-lucide="${escapeHtml(skill.icon)}"></i></div>
            <span class="skill-cat-tag">${escapeHtml(skill.category)}</span>
          </div>
          <h3>${escapeHtml(skill.name)}</h3>
          <p>${escapeHtml(skill.detail)}</p>
          <div class="skill-pulse-bar" aria-hidden="true"><span></span></div>
        </article>`
      )
      .join("");

    refreshIcons();
    bindCardSpotlight(grid);
  }

  function initSkillFilters() {
    const bar = $("#skills-filters");
    if (!bar) return;
    const categories = ["All", "Frontend", "Programming", "Database", "Core & Tools"];
    bar.innerHTML = categories
      .map(
        (cat, idx) =>
          `<button type="button" class="filter-btn ${idx === 0 ? "active" : ""}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", bar).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSkills(btn.dataset.filter);
    });
  }

  function renderInternships() {
    const target = $("#experience-timeline");
    if (!target) return;
    const cards = data.internships
      .map(
        (item) => `
        <div class="timeline-item reveal">
          <span class="timeline-node" aria-hidden="true"></span>
          <article class="glass-card timeline-card">
            <div class="timeline-meta">
              <span class="timeline-period">${escapeHtml(item.duration)}</span>
              <span class="tag">${escapeHtml(item.location)}</span>
            </div>
            <h3>${escapeHtml(item.role)}</h3>
            <div class="timeline-company">
              <i data-lucide="building-2" style="width:16px;height:16px;"></i>
              <span>${escapeHtml(item.company)}</span>
            </div>
            <div class="timeline-project-label">
              <i data-lucide="folder-kanban"></i>
              <span>Project: ${escapeHtml(item.project)}</span>
            </div>
            <p>${escapeHtml(item.summary)}</p>
            <ul class="timeline-highlights">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </article>
        </div>`
      )
      .join("");

    target.innerHTML = `<div class="timeline-progress" aria-hidden="true"></div>${cards}`;
  }

  function renderProjects(filter = "All") {
    const grid = $("#projects-grid");
    if (!grid) return;
    const items =
      filter === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map(
        (project, i) => `
        <article class="glass-card project-card tilt-card reveal is-visible" style="transition-delay:${Math.min(i * 45, 220)}ms">
          <div class="project-preview theme-${escapeHtml(project.theme)}">
            <div class="preview-top">
              <span class="preview-badge">${escapeHtml(project.badge)}</span>
              <div class="preview-icon-box"><i data-lucide="${escapeHtml(project.icon)}"></i></div>
            </div>
            <div class="preview-mock">
              ${project.metrics.map((m) => `<span class="mock-pill">${escapeHtml(m)}</span>`).join("")}
            </div>
          </div>
          <div class="project-body">
            <span class="project-cat">${escapeHtml(project.category)}</span>
            <h3>${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            <p class="project-desc">${escapeHtml(project.shortDescription)}</p>
            <div class="tag-row">
              ${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(project.id)}">
                <i data-lucide="maximize-2"></i>
                View Details
              </button>
              <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                <i data-lucide="github"></i>
                GitHub
              </a>
              ${
                project.demoUrl
                  ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                      <i data-lucide="external-link"></i>
                      Live Demo
                    </a>`
                  : `<span class="btn btn-ghost btn-sm btn-disabled" title="Deployment URL not added yet">
                      <i data-lucide="globe"></i>
                      Demo Soon
                    </span>`
              }
            </div>
          </div>
        </article>`
      )
      .join("");

    refreshIcons();
    bindCardSpotlight(grid);
    bindTiltCards(grid);
  }

  function initProjectFilters() {
    const bar = $("#projects-filters");
    if (!bar) return;
    const categories = ["All", "AI / ML", "Full Stack", "Cybersecurity"];
    bar.innerHTML = categories
      .map(
        (cat, idx) =>
          `<button type="button" class="filter-btn ${idx === 0 ? "active" : ""}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", bar).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  }

  function renderEducation() {
    const target = $("#education-timeline");
    if (!target) return;
    const cards = data.education
      .map(
        (edu) => `
        <div class="timeline-item reveal">
          <span class="timeline-node" aria-hidden="true"></span>
          <article class="glass-card timeline-card">
            <div class="timeline-meta">
              <span class="timeline-period">${escapeHtml(edu.period)}</span>
              <span class="score-pill">${escapeHtml(edu.score)}</span>
            </div>
            <h3>${escapeHtml(edu.degree)}</h3>
            <div class="timeline-company">
              <i data-lucide="graduation-cap" style="width:17px;height:17px;"></i>
              <span>${escapeHtml(edu.institution)}</span>
            </div>
            <p>${escapeHtml(edu.highlights)}</p>
          </article>
        </div>`
      )
      .join("");

    target.innerHTML = `<div class="timeline-progress" aria-hidden="true"></div>${cards}`;
  }

  function renderAchievements() {
    const grid = $("#achievements-grid");
    if (!grid) return;
    grid.innerHTML = data.achievements
      .map(
        (ach) => `
        <article class="glass-card achievement-card accent-${escapeHtml(ach.accent)} reveal">
          <div class="achievement-head">
            <div class="skill-icon"><i data-lucide="${escapeHtml(ach.icon)}"></i></div>
            <span class="skill-cat-tag">${escapeHtml(ach.category)}</span>
          </div>
          <h3>${escapeHtml(ach.title)}</h3>
          <span class="achievement-issuer">${escapeHtml(ach.issuer)}</span>
          <p>${escapeHtml(ach.description)}</p>
        </article>`
      )
      .join("");
  }

  /* -------------------------------------------------------------------------
     Project Details Modal
  ------------------------------------------------------------------------- */
  function initModal() {
    const backdrop = $("#project-modal");
    const closeBtn = $("#modal-close");
    if (!backdrop) return;

    function openModal(projectId) {
      const project = data.projects.find((p) => p.id === projectId);
      if (!project) return;

      $("#modal-category").textContent = `${project.category} · ${project.badge}`;
      $("#modal-title").textContent = project.title;
      $("#modal-subtitle").textContent = project.subtitle;
      $("#modal-description").textContent = project.fullDescription;
      $("#modal-features").innerHTML = project.features
        .map((f) => `<li><i data-lucide="check-circle-2"></i><span>${escapeHtml(f)}</span></li>`)
        .join("");
      $("#modal-tech").innerHTML = project.tech
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join("");
      $("#modal-github").href = project.githubUrl;

      const demoLink = $("#modal-demo");
      if (project.demoUrl) {
        demoLink.href = project.demoUrl;
        demoLink.style.display = "inline-flex";
      } else {
        demoLink.style.display = "none";
      }

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      refreshIcons();
    }

    function closeModal() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-project]");
      if (trigger) {
        openModal(trigger.dataset.openProject);
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* -------------------------------------------------------------------------
     Typewriter Effect
  ------------------------------------------------------------------------- */
  function initTypewriter() {
    const el = $("#typewriter-text");
    if (!el) return;
    const roles = data.profile.heroRoles;

    if (prefersReduced) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1750);
          return;
        }
        setTimeout(tick, 68);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 340);
          return;
        }
        setTimeout(tick, 36);
      }
    }

    tick();
  }

  /* -------------------------------------------------------------------------
     Navigation, Active Highlight, Scroll Progress & Back to Top
  ------------------------------------------------------------------------- */
  function initNavigation() {
    const navbar = $("#navbar");
    const progress = $("#scroll-progress");
    const backToTop = $("#back-to-top");
    const sections = $$("main section[id]");
    const navLinks = $$(".nav-links a, .mobile-drawer a");
    const menuBtn = $("#menu-toggle");
    const drawer = $("#mobile-drawer");
    const backdrop = $("#drawer-backdrop");

    function setDrawer(open) {
      if (!drawer || !backdrop || !menuBtn) return;
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
      refreshIcons();
    }

    if (menuBtn) {
      menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
    }
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    $$(".mobile-drawer a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progress) progress.style.width = pct + "%";
      if (navbar) navbar.classList.toggle("is-scrolled", scrollY > 36);
      if (backToTop) backToTop.classList.toggle("is-visible", scrollY > 480);

      // Active section detection
      let activeId = "home";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) activeId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
      });

      // Animate vertical timeline progress bars
      $$(".timeline").forEach((tl) => {
        const bar = $(".timeline-progress", tl);
        if (!bar) return;
        const rect = tl.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.72;
        const ratio = Math.max(0, Math.min(1, (viewMid - rect.top) / Math.max(rect.height, 1)));
        bar.style.height = `${ratio * 100}%`;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      });
    }
  }

  /* -------------------------------------------------------------------------
     Scroll Reveal Observer
  ------------------------------------------------------------------------- */
  function initScrollReveal() {
    const els = $$(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* -------------------------------------------------------------------------
     Custom Cursor, Spotlight & Card Glow Tracking
  ------------------------------------------------------------------------- */
  function bindCardSpotlight(scope = document) {
    if (!isFinePointer || prefersReduced) return;
    $$(".glass-card", scope).forEach((card) => {
      if (card._spotBound) return;
      card._spotBound = true;
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function bindTiltCards(scope = document) {
    if (!isFinePointer || prefersReduced) return;
    $$(".tilt-card", scope).forEach((card) => {
      if (card._tiltBound) return;
      card._tiltBound = true;
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initPointerEffects() {
    if (!isFinePointer || prefersReduced) return;

    const spotlight = $("#spotlight");

    document.addEventListener("mousemove", (e) => {
      if (spotlight) {
        spotlight.style.setProperty("--sx", `${e.clientX}px`);
        spotlight.style.setProperty("--sy", `${e.clientY}px`);
      }
    });

    // Magnetic buttons
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });

    // Hero portrait subtle 3D tilt
    const stage = $("#portrait-stage");
    if (stage) {
      stage.addEventListener("mousemove", (e) => {
        const rect = stage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        stage.style.transform = `rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
      });
      stage.addEventListener("mouseleave", () => {
        stage.style.transform = "";
      });
    }
  }

  /* -------------------------------------------------------------------------
     Ambient Floating Particles Canvas
  ------------------------------------------------------------------------- */
  function initParticles() {
    const canvas = $("#particles-canvas");
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext("2d");
    let width = 0, height = 0, particles = [];

    const count = window.innerWidth < 768 ? 26 : 52;
    const colors = ["#00FFB2", "#00D9FF", "#795CFF"];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function create() {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.45 + 0.2
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = isLight ? p.alpha * 0.45 : p.alpha;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isLight ? "#5B3DF5" : "#00D9FF";
            ctx.globalAlpha = (1 - dist / 120) * (isLight ? 0.06 : 0.09);
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    resize();
    create();
    draw();
    window.addEventListener("resize", () => {
      resize();
      create();
    });
  }

  /* -------------------------------------------------------------------------
     Copy Email Button
  ------------------------------------------------------------------------- */
  function initCopyEmail() {
    const btn = $("#copy-email");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.profile.email);
        showToast("Email copied to clipboard!");
      } catch {
        showToast(data.profile.email);
      }
    });
  }

  /* -------------------------------------------------------------------------
     Contact Form (Netlify Forms AJAX — URL-encoded, zero fake success)
  ------------------------------------------------------------------------- */
  function initContactForm() {
    const form = $("#contact-form");
    const status = $("#form-status");
    const submitBtn = $("#form-submit");
    if (!form || !status || !submitBtn) return;

    function showStatus(type, message) {
      status.className = `form-status is-visible is-${type}`;
      status.innerHTML = `<i data-lucide="${type === "success" ? "check-circle-2" : "alert-circle"}"></i><span>${message}</span>`;
      refreshIcons();
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i data-lucide="loader-2"></i> Sending...`;
      refreshIcons();
      status.className = "form-status";

      const encoded = new URLSearchParams(new FormData(form)).toString();

      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encoded
        });

        if (res.ok) {
          form.reset();
          showStatus(
            "success",
            "Message sent! Thank you for reaching out — I'll get back to you soon."
          );
        } else {
          showStatus(
            "error",
            `Could not send via Netlify Forms (HTTP ${res.status}). Enable form detection in Netlify or email me directly at <a href="mailto:${escapeHtml(data.profile.email)}" style="text-decoration:underline;">${escapeHtml(data.profile.email)}</a>.`
          );
        }
      } catch {
        showStatus(
          "error",
          `Network error while sending. You can email me directly at <a href="mailto:${escapeHtml(data.profile.email)}" style="text-decoration:underline;">${escapeHtml(data.profile.email)}</a>.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
        refreshIcons();
      }
    });
  }

  /* -------------------------------------------------------------------------
     Init
  ------------------------------------------------------------------------- */
  function init() {
    initPreloader();
    initTheme();
    renderQuickFacts();
    initSkillFilters();
    renderSkills("All");
    renderInternships();
    initProjectFilters();
    renderProjects("All");
    renderEducation();
    renderAchievements();
    initModal();
    initTypewriter();
    initNavigation();
    initScrollReveal();
    bindCardSpotlight(document);
    bindTiltCards(document);
    initPointerEffects();
    initParticles();
    initCopyEmail();
    initContactForm();
    refreshIcons();

    const yearEl = $("#current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
