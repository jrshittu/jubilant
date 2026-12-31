(function () {
  const awardTitleMap = [
    [".creative-track-certificate-preview[data-track='p5']", "Creative Coder"],
    [".completion-certificate", "Foundations Superstar Certificate"],
    [".junior-coder-badge", "Scratch Champion"],
    [".scratchjr-master-preview", "ScratchJr Master"],
    [".canva-award-preview", "Super Creator"],
    [".google-sites-certificate-preview", "Web Publisher"],
    [".kodu-certificate-preview", "Kodu Game Master"],
    [".creative-track-certificate-preview", "Creative Code Master"],
    [".git-certificate-preview", "Git & GitHub Master"],
    [".web-certificate-preview", "Web Builder"]
  ];

  const awardCopyMap = [
    [".creative-track-certificate-preview[data-track='p5']", "Completed every p5.js painting activity and final creative check"],
    [".completion-certificate", "Completed all 15 Foundations games"],
    [".junior-coder-badge", "Completed all 4 Scratch step quizzes"],
    [".scratchjr-master-preview", "Created 6 complete ScratchJr stories, explored every project, and passed the mastery quiz"],
    [".canva-award-preview", "Completed 7 Canva creative projects"],
    [".google-sites-certificate-preview", "Completed 10 Google Sites projects"],
    [".kodu-certificate-preview", "Completed 10 Kodu game challenges"],
    [".creative-track-certificate-preview", "Completed the HTML, CSS and creative code projects"],
    [".git-certificate-preview", "Completed Git & GitHub activities and projects"],
    [".web-certificate-preview", "Completed 11 web projects and the HTML & CSS quiz"]
  ];

  const awardNameInputIds = [
    [".creative-track-certificate-preview[data-track='p5']", "p5StudioCertificateName"],
    [".completion-certificate", "certificateName"],
    [".junior-coder-badge", "scratchBadgeName"],
    [".scratchjr-master-preview", "scratchJrBadgeName"],
    [".canva-award-preview", "canvaBadgeName"],
    [".google-sites-certificate-preview", "googleSitesCertificateName"],
    [".kodu-certificate-preview", "koduCertificateName"],
    [".git-certificate-preview", "gitIntegratedName"],
    [".web-certificate-preview", "webCertificateName"]
  ];

  const awardPreviewSelectors = awardTitleMap.map(([selector]) => selector).join(",");

  const findAwardValue = (preview, pairs, fallback) => {
    for (const [selector, value] of pairs) {
      if (preview.matches(selector)) return value;
    }
    return fallback;
  };

  const getAwardName = (preview) => {
    for (const [selector, inputId] of awardNameInputIds) {
      if (preview.matches(selector)) {
        const input = document.getElementById(inputId);
        if (input?.value.trim()) return input.value.trim();
      }
    }

    const nameElement = preview.querySelector(
      ".certificate-recipient, .scratch-badge-recipient, .scratchjr-badge-recipient, .canva-badge-recipient, .google-sites-certificate-recipient, .kodu-certificate-recipient, .git-certificate-recipient, .web-certificate-recipient"
    );
    const name = nameElement?.textContent.trim();
    return name && name !== "Your name" ? name : "Learner Name";
  };

  const updateAwardOverlay = (preview) => {
    let overlay = preview.querySelector(".award-sheet-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "award-sheet-overlay";
      overlay.innerHTML =
        '<h3 class="award-sheet-title"></h3>' +
        '<p class="award-sheet-presented">This is proudly presented to</p>' +
        '<strong class="award-sheet-name"></strong>';
      preview.appendChild(overlay);
    }

    overlay.querySelector(".award-sheet-title").textContent =
      findAwardValue(preview, awardTitleMap, "Achievement Award");
    overlay.querySelector(".award-sheet-name").textContent = getAwardName(preview);
    preview.classList.add("award-cleaned");
  };

  document.querySelectorAll(awardPreviewSelectors).forEach(updateAwardOverlay);

  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => {
      document.querySelectorAll(awardPreviewSelectors).forEach(updateAwardOverlay);
    });
  });

  const root = document.documentElement;
  const storedTheme = localStorage.getItem("tinydev-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const initialTheme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : preferredTheme;
  root.dataset.theme = initialTheme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", initialTheme === "dark" ? "#171915" : "#f3efe6");

  const addThemeToggle = () => {
    const header = document.querySelector(".site-header, .topbar, .journey-header");
    if (!header || header.querySelector(".theme-toggle")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.setAttribute("aria-label", "Switch to dark mode");
    button.setAttribute("title", "Switch to dark mode");

    const updateButton = () => {
      const dark = root.dataset.theme === "dark";
      button.textContent = dark ? "◐" : "◑";
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
    };

    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("tinydev-theme", root.dataset.theme);
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", root.dataset.theme === "dark" ? "#171915" : "#f3efe6");
      updateButton();
    });

    updateButton();
    const insertionPoint =
      header.querySelector(".mode-picker") ||
      header.querySelector(".practice-label") ||
      null;
    if (insertionPoint) {
      header.insertBefore(button, insertionPoint);
    } else {
      header.appendChild(button);
    }
  };

  addThemeToggle();

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNavigation = document.getElementById("main-navigation");
  if (menuToggle && mainNavigation) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".sr-only").textContent = "Open navigation";
      mainNavigation.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
      mainNavigation.classList.toggle("is-open", !isOpen);
    });

    mainNavigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) closeMenu();
    });
  }

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".scroll-progress")) {
    document.body.appendChild(progress);
  }

  const revealSelector = [
    ".section-heading",
    ".update-card",
    ".foundation-card",
    ".path-step",
    ".student-project",
    ".family-points article",
    ".level-card",
    ".roadmap-card",
    ".station-section",
    ".roadmap-section",
    ".certificate-section",
    ".projects-intro",
    ".project-browser",
    ".project-card",
    ".creative-track-panel",
    ".creative-track-card",
    ".hero-copy",
    ".hero-art"
  ].join(",");

  const revealItems = Array.from(document.querySelectorAll(revealSelector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.setProperty("--reveal-index", String(index % 5));
  });

  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  if (!reducedMotion) {
    let ticking = false;
    const update = () => {
      const top = window.scrollY;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const amount = range > 0 ? Math.min(Math.max(top / range, 0), 1) : 0;
      document.documentElement.style.setProperty("--scroll-progress-width", `${amount * 100}%`);

      const hero = document.querySelector(".hero-art");
      if (hero) {
        hero.style.setProperty("--hero-offset", `${Math.min(top * 0.06, 36)}px`);
      }
      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }
})();
