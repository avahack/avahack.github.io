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
  if (!prefersReduced) {
    document.querySelectorAll("[data-term-animate]").forEach(function (term) {
      var cmdEl = term.querySelector(".term-cmd-text");
      var rows = term.querySelectorAll(".term-row");
      var fill = term.querySelector(".term-bar-fill");
      var foot = term.querySelector(".term-foot");
      if (rows.length === 0) return;

      var fullCmd = cmdEl ? cmdEl.textContent : "";
      if (cmdEl) cmdEl.textContent = "";
      if (fill) fill.style.width = "0%";
      term.classList.add("term-animating");

      var cIdx = 0;
      function typeNextChar() {
        if (cIdx < fullCmd.length) {
          cIdx += 1;
          cmdEl.textContent = fullCmd.slice(0, cIdx);
          setTimeout(typeNextChar, 20);
        } else {
          revealRow(0);
        }
      }

      function revealRow(rIdx) {
        if (rIdx < rows.length) {
          rows[rIdx].classList.add("is-shown");
          if (fill) {
            fill.style.width = Math.round(((rIdx + 1) / rows.length) * 100) + "%";
          }
          setTimeout(function () {
            revealRow(rIdx + 1);
          }, 95);
        } else if (foot) {
          foot.classList.add("is-shown");
        }
      }

      setTimeout(typeNextChar, 140);
    });
  }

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

  var toastEl = null;
  var toastTimer = null;
  function showToast(message) {
    if (!document.body) return;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "copy-toast no-print";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  var copyEmailLinks = document.querySelectorAll(".js-copy-email");
  var feedback = document.getElementById("copy-feedback");
  copyEmailLinks.forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var email = el.getAttribute("data-email") || "Lprathap66@gmail.com";
      copyText(email).then(function () {
        var msg = "Copied to clipboard: " + email;
        showToast(msg);
        if (feedback) {
          feedback.textContent = msg;
          setTimeout(function () {
            feedback.textContent = "";
          }, 2600);
        }
      });
    });
  });

  var certLinks = document.querySelectorAll('a[href*="assets/certs/"]');
  var imageCertLinks = [];
  certLinks.forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (/\.(png|jpe?g|webp)$/i.test(href)) {
      imageCertLinks.push(link);
    }
  });

  if (imageCertLinks.length > 0 && document.body) {
    var lightbox = document.createElement("div");
    lightbox.className = "cert-lightbox no-print";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Certificate preview");
    lightbox.setAttribute("aria-hidden", "true");

    var dialog = document.createElement("div");
    dialog.className = "cert-lightbox-dialog";

    var lbHead = document.createElement("div");
    lbHead.className = "cert-lightbox-head";

    var lbTitle = document.createElement("span");
    lbTitle.className = "cert-lightbox-title";

    var lbActions = document.createElement("div");
    lbActions.className = "cert-lightbox-actions";

    var lbOpen = document.createElement("a");
    lbOpen.className = "cert-lightbox-btn";
    lbOpen.target = "_blank";
    lbOpen.rel = "noopener noreferrer";
    lbOpen.textContent = "Open full ↗";

    var lbClose = document.createElement("button");
    lbClose.type = "button";
    lbClose.className = "cert-lightbox-btn";
    lbClose.setAttribute("aria-label", "Close certificate preview");
    lbClose.textContent = "Close";

    lbActions.appendChild(lbOpen);
    lbActions.appendChild(lbClose);
    lbHead.appendChild(lbTitle);
    lbHead.appendChild(lbActions);

    var lbBody = document.createElement("div");
    lbBody.className = "cert-lightbox-body";

    var lbImg = document.createElement("img");
    lbImg.className = "cert-lightbox-img";
    lbImg.alt = "";

    lbBody.appendChild(lbImg);
    dialog.appendChild(lbHead);
    dialog.appendChild(lbBody);
    lightbox.appendChild(dialog);
    document.body.appendChild(lightbox);

    var lastTrigger = null;
    function closeLightbox() {
      if (!lightbox.classList.contains("open")) return;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function openLightbox(trigger, href, title) {
      lastTrigger = trigger;
      lbImg.src = href;
      lbImg.alt = title;
      lbTitle.textContent = title;
      lbOpen.href = href;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    imageCertLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        var href = link.getAttribute("href") || "";
        var card = link.closest ? link.closest(".cert-card") : null;
        var nameEl = card ? card.querySelector(".cert-name") : null;
        var title = nameEl ? nameEl.textContent.trim() : (link.getAttribute("aria-label") || "Certificate");
        openLightbox(link, href, title);
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
})();
