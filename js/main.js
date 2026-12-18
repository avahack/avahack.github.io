(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");

  function syncThemeLabel(theme) {
    if (!themeLabel) return;
    themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
  }

  syncThemeLabel(root.getAttribute("data-theme") || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.classList.add("theme-transition");
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      syncThemeLabel(next);
      setTimeout(function () {
        root.classList.remove("theme-transition");
      }, 280);
    });
  }

  var header = document.querySelector(".site-header");
  var backBtn = document.getElementById("back-to-top");
  var scrollTicking = false;
  function updateScrollUI() {
    scrollTicking = false;
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 50);
    }
    if (backBtn) {
      backBtn.classList.toggle("visible", window.scrollY > 360);
    }
  }
  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  if (backBtn) {
    backBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && siteNav.classList.contains("open")) {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && !window.location.hash && "IntersectionObserver" in window) {
    var sections = document.querySelectorAll("main .section");
    var pending = [];
    sections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        sec.classList.add("reveal-pending");
        pending.push(sec);
      }
    });
    if (pending.length > 0) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
      pending.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  var filterBtns = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      projectCards.forEach(function (card) {
        var cats = (card.getAttribute("data-category") || "").split(" ");
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(ta);
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  var copyEmailLinks = document.querySelectorAll(".js-copy-email");
  var feedback = document.getElementById("copy-feedback");
  copyEmailLinks.forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var email = el.getAttribute("data-email") || "Lprathap66@gmail.com";
      copyText(email).then(function () {
        if (feedback) {
          feedback.textContent = "Copied to clipboard: " + email;
          setTimeout(function () {
            feedback.textContent = "";
          }, 2600);
        }
      });
    });
  });
})();
