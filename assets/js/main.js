/* Tanmay Singla — Architectural Interactive Engine */
(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Scroll Progress Line
  const progressBar = document.querySelector(".scroll-progress");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      function () {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        progressBar.style.width = pct.toFixed(1) + "%";
      },
      { passive: true }
    );
  }

  // 3. 12-Column Architectural Layout Grid Toggle [G]
  const gridBtn = document.getElementById("arch-grid-toggle");
  if (gridBtn) {
    function toggleGrid() {
      const active = document.body.classList.toggle("show-arch-grid");
      gridBtn.classList.toggle("is-on", active);
      gridBtn.setAttribute("aria-pressed", String(active));
      gridBtn.textContent = active ? "Grid: ON [G]" : "Grid [G]";
    }
    gridBtn.addEventListener("click", toggleGrid);
    window.addEventListener("keydown", function (e) {
      if (
        (e.key === "g" || e.key === "G") &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        toggleGrid();
      }
    });
  }

  // 4. Custom Magnetic Cursor Ring (Desktop Pointer)
  const cursorRing = document.getElementById("cursor-ring");
  if (cursorRing && !prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    window.addEventListener("mousemove", function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      cursorRing.classList.add("is-visible");
    });

    document.querySelectorAll("a, button, .work-row, .blueprint-node").forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        cursorRing.classList.add("is-active");
      });
      el.addEventListener("mouseleave", function () {
        cursorRing.classList.remove("is-active");
      });
    });

    function animateCursor() {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      cursorRing.style.transform =
        "translate(" +
        (currentX - cursorRing.offsetWidth / 2).toFixed(1) +
        "px, " +
        (currentY - cursorRing.offsetHeight / 2).toFixed(1) +
        "px)";
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // 5. Interactive Hero HTML5 Canvas Particle Field
  const canvas = document.getElementById("hero-canvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let pointer = { x: -9999, y: -9999 };
    const nodes = [];

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const count = 42;
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 650),
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38
      });
    }

    window.addEventListener("mousemove", function (e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.fillStyle = "rgba(240, 237, 230, 0.45)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.strokeStyle = "rgba(240, 237, 230, " + ((1 - dist / 145) * 0.16).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 180) {
          ctx.strokeStyle = "rgba(255, 61, 0, " + ((1 - pd / 180) * 0.45).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // 6. Interactive Work Index Hover Preview Switcher
  const workRows = document.querySelectorAll("[data-work-preview]");
  if (workRows.length) {
    const previews = {
      lumen: {
        img: "assets/images/lumen-saas-website-mockup.svg",
        alt: "SaaS website redesign case study performance comparison",
        title: "01 // Lumen Analytics (SaaS Redesign)",
        desc: "Replaced a 4.3s page-builder site with semantic HTML5 and structured product clusters—lifting organic signups by 185%.",
        href: "portfolio/saas-website-redesign-case-study.html",
        cta: "Open SaaS Case Study"
      },
      aura: {
        img: "assets/images/aura-ecommerce-store-mockup.svg",
        alt: "Custom ecommerce website case study storefront architecture",
        title: "02 // Aura Botanical (Custom Ecommerce)",
        desc: "Headless D2C storefront with canonical collection hubs and Product JSON-LD, achieving 3.9% store conversion.",
        href: "portfolio/custom-ecommerce-website-case-study.html",
        cta: "Open Ecommerce Case Study"
      },
      checklist: {
        img: "assets/images/core-web-vitals-speed-chart.svg",
        alt: "Core Web Vitals optimization and website launch SEO checklist benchmarks",
        title: "03 // Website Launch SEO Checklist",
        desc: "The 15-step pre-launch technical audit guarding 301 redirects, canonicals, sitemaps, and 0.00 CLS across deployments.",
        href: "guides/website-launch-seo-checklist.html",
        cta: "Read Launch Checklist"
      }
    };

    const pImg = document.getElementById("work-preview-img");
    const pTitle = document.getElementById("work-preview-title");
    const pDesc = document.getElementById("work-preview-desc");
    const pLink = document.getElementById("work-preview-link");

    workRows.forEach(function (row) {
      function activate() {
        const key = row.getAttribute("data-work-preview");
        const item = previews[key] || previews.lumen;
        workRows.forEach(function (r) {
          r.classList.toggle("is-active", r === row);
        });
        if (pImg) {
          pImg.setAttribute("src", item.img);
          pImg.setAttribute("alt", item.alt);
        }
        if (pTitle) pTitle.textContent = item.title;
        if (pDesc) pDesc.textContent = item.desc;
        if (pLink) {
          pLink.setAttribute("href", item.href);
          pLink.textContent = item.cta + " →";
        }
      }
      row.addEventListener("mouseenter", activate);
      row.addEventListener("focus", activate);
    });
  }

  // 7. Interactive CAD-Style SEO Blueprint Inspector
  const bpNodes = document.querySelectorAll("[data-cluster-node]");
  if (bpNodes.length) {
    const nodeInfo = {
      hub: {
        title: "Homepage Pillar Hub (/)",
        keyword: "custom website builder (Primary)",
        schema: "ProfessionalService + WebSite + FAQPage",
        desc: "Distributes internal link equity across service verticals, case studies, and launch playbooks.",
        href: "portfolio/website-builder-portfolio.html",
        cta: "Open Website Builder Portfolio"
      },
      lumen: {
        title: "SaaS Website Redesign Case Study",
        keyword: "SaaS website redesign case study",
        schema: "CreativeWork + BreadcrumbList",
        desc: "Cut mobile LCP from 4.3s to 0.8s and lifted organic demo signups by +185%.",
        href: "portfolio/saas-website-redesign-case-study.html",
        cta: "Read SaaS Case Study"
      },
      aura: {
        title: "Custom Ecommerce Website Case Study",
        keyword: "custom ecommerce website case study",
        schema: "CreativeWork + Product + Offer",
        desc: "Canonicalized collection filters and implemented rich product snippets to reach 3.9% CVR.",
        href: "portfolio/custom-ecommerce-website-case-study.html",
        cta: "Read Ecommerce Case Study"
      },
      services: {
        title: "Custom Web Design Services",
        keyword: "custom web design services",
        schema: "Service + FAQPage + BreadcrumbList",
        desc: "Commercial service landing pages engineered around buyer intent and Core Web Vitals.",
        href: "services/custom-web-design-services.html",
        cta: "Explore Web Design Services"
      },
      seo: {
        title: "Technical SEO Optimization",
        keyword: "technical seo optimization",
        schema: "Service + FAQPage + BreadcrumbList",
        desc: "Core Web Vitals tuning, structured data, XML sitemaps, and zero-orphan internal linking.",
        href: "services/technical-seo-optimization.html",
        cta: "Explore Technical SEO"
      }
    };

    const cTitle = document.getElementById("cluster-title");
    const cKw = document.getElementById("cluster-kw");
    const cSchema = document.getElementById("cluster-schema");
    const cDesc = document.getElementById("cluster-desc");
    const cLink = document.getElementById("cluster-link");

    bpNodes.forEach(function (node) {
      node.addEventListener("click", function () {
        const key = node.getAttribute("data-cluster-node");
        const info = nodeInfo[key] || nodeInfo.hub;
        bpNodes.forEach(function (n) {
          n.classList.toggle("is-active", n === node);
        });
        if (cTitle) cTitle.textContent = info.title;
        if (cKw) cKw.textContent = info.keyword;
        if (cSchema) cSchema.textContent = info.schema;
        if (cDesc) cDesc.textContent = info.desc;
        if (cLink) {
          cLink.setAttribute("href", info.href);
          cLink.textContent = info.cta + " →";
        }
      });
    });
  }

  // 8. Scope & Budget Estimator
  const estimator = document.getElementById("project-estimator");
  if (estimator) {
    const typeEl = document.getElementById("est-type");
    const pagesEl = document.getElementById("est-pages");
    const seoEl = document.getElementById("est-seo");
    const priceOut = document.getElementById("est-price-out");
    const timelineOut = document.getElementById("est-timeline-out");
    const stackOut = document.getElementById("est-stack-out");

    const typeRates = {
      portfolio: { base: 1800, weeks: 2, stack: "Static HTML5 + Edge CDN" },
      saas: { base: 3400, weeks: 4, stack: "Jamstack + Headless CMS" },
      ecommerce: { base: 4600, weeks: 5, stack: "Custom Storefront + Checkout" },
      redesign: { base: 2600, weeks: 3, stack: "Migration + Redirect Mapping" }
    };

    const seoAddons = {
      core: { price: 0, weeks: 0 },
      growth: { price: 750, weeks: 1 },
      enterprise: { price: 1400, weeks: 2 }
    };

    function updateEstimate() {
      const proj = typeRates[typeEl.value] || typeRates.portfolio;
      const pages = Math.max(1, Math.min(50, Number(pagesEl.value) || 6));
      const seo = seoAddons[seoEl.value] || seoAddons.core;
      const total = proj.base + Math.max(0, pages - 5) * 180 + seo.price;
      const totalWeeks = proj.weeks + Math.floor(pages / 12) + seo.weeks;
      priceOut.textContent = "$" + total.toLocaleString("en-US");
      timelineOut.textContent = totalWeeks + " - " + (totalWeeks + 1) + " Weeks";
      stackOut.textContent = proj.stack;
    }

    [typeEl, pagesEl, seoEl].forEach(function (el) {
      if (el) {
        el.addEventListener("input", updateEstimate);
        el.addEventListener("change", updateEstimate);
      }
    });
    updateEstimate();
  }

  // 9. Contact Form Confirmation
  const contactForm = document.getElementById("contact-project-form");
  const contactStatus = document.getElementById("contact-form-status");
  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = document.getElementById("contact-name");
      const visitorName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
      contactStatus.textContent =
        "Thanks, " + visitorName + ". Your project brief is logged—expect a direct reply within 1 business day.";
      contactStatus.style.display = "block";
      contactForm.reset();
    });
  }
})();
