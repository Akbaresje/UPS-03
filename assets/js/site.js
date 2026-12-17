/* =========================================================
   UPS — PT Unggul Pawenang Sentosa
   Site interactions: header, mobile nav, language toggle,
   reveal, project filter, service nav, contact form
   ========================================================= */
(function () {
  "use strict";

  var LANGS = ["id", "en"];
  var STORAGE_KEY = "ups-lang";

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return "id";
  }

  function prefersReduced() {
    return !!(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  /* ---------------- Language ---------------- */
  function currentLang() {
    return document.documentElement.getAttribute("lang") === "en" ? "en" : "id";
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.hasAttribute("data-id-html")) {
        el.setAttribute("data-id-html", el.innerHTML);
      }
      if (lang === "en") {
        el.innerHTML = el.getAttribute("data-en");
      } else if (el.getAttribute("data-id-html") !== el.innerHTML) {
        el.innerHTML = el.getAttribute("data-id-html");
      }
    });

    document.querySelectorAll("[data-en-placeholder]").forEach(function (el) {
      if (!el.hasAttribute("data-id-placeholder")) {
        el.setAttribute("data-id-placeholder", el.getAttribute("placeholder") || "");
      }
      el.setAttribute(
        "placeholder",
        lang === "en" ? el.getAttribute("data-en-placeholder") : el.getAttribute("data-id-placeholder")
      );
    });

    document.querySelectorAll("[data-en-aria-label]").forEach(function (el) {
      if (!el.hasAttribute("data-id-aria-label")) {
        el.setAttribute("data-id-aria-label", el.getAttribute("aria-label") || "");
      }
      el.setAttribute(
        "aria-label",
        lang === "en" ? el.getAttribute("data-en-aria-label") : el.getAttribute("data-id-aria-label")
      );
    });

    var root = document.documentElement;
    if (lang === "en" && root.getAttribute("data-title-en")) {
      document.title = root.getAttribute("data-title-en");
    } else if (lang === "id" && root.getAttribute("data-title-id")) {
      document.title = root.getAttribute("data-title-id");
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var key = lang === "en" ? "data-meta-en" : "data-meta-id";
      if (root.getAttribute(key)) meta.setAttribute("content", root.getAttribute(key));
    }

    document.querySelectorAll(".lang-switch").forEach(function (btn) {
      btn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      var idSpan = btn.querySelector("[data-lang-id]");
      var enSpan = btn.querySelector("[data-lang-en]");
      if (idSpan) idSpan.classList.toggle("is-active", lang === "id");
      if (enSpan) enSpan.classList.toggle("is-active", lang === "en");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function initLang() {
    applyLang(getLang());
    var fadeTimer = null;

    function switchTo(lang) {
      if (prefersReduced()) {
        applyLang(lang);
        return;
      }
      if (document.body.classList.contains("is-lang-switching")) return;
      document.body.classList.add("is-lang-switching");
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(function () {
        applyLang(lang);
        window.requestAnimationFrame(function () {
          document.body.classList.remove("is-lang-switching");
        });
        window.setTimeout(function () {
          document.body.classList.remove("is-lang-switching");
        }, 500);
      }, 170);
    }

    document.querySelectorAll(".lang-switch").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTo(currentLang() === "id" ? "en" : "id");
      });
    });
  }

  /* ---------------- Header ---------------- */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- Mobile menu ---------------- */
  function initMenu() {
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      var wasOpen = menu.classList.contains("is-open");
      if (open === wasOpen) return;
      menu.classList.toggle("is-open", open);
      if (open) menu.scrollTop = 0;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        var first = menu.querySelector("a");
        if (first) first.focus();
      } else {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setOpen(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (!menu.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the toggle and the open menu.
      var focusables = [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll("a")));
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) setOpen(false);
    });
  }

  /* ---------------- Page transitions ---------------- */
  function initPageTransitions() {
    if (prefersReduced()) return;
    var leaving = false;

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      var anchor = e.target.closest ? e.target.closest("a") : null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      var href = anchor.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;

      var url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch (err) {
        return;
      }
      if (url.protocol !== "file:" && url.protocol !== "http:" && url.protocol !== "https:") {
        return;
      }
      if (url.origin !== window.location.origin && url.protocol !== "file:") return;
      if (url.href.split("#")[0] === window.location.href.split("#")[0]) return;

      e.preventDefault();
      if (leaving) return;
      leaving = true;
      document.documentElement.classList.add("is-leaving");
      window.setTimeout(function () {
        window.location.href = url.href;
      }, 190);
    });

    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      leaving = false;
      document.documentElement.classList.remove("is-leaving");
    });
  }

  /* ---------------- Hero slideshow ---------------- */
  function initHeroSlides() {
    var media = document.getElementById("heroMedia");
    if (!media) return;
    var slides = Array.prototype.slice.call(media.querySelectorAll(".hero-slide"));
    if (slides.length < 2) return;

    var nav = document.getElementById("heroSlides");
    var dots = nav ? Array.prototype.slice.call(nav.querySelectorAll(".hero-slidebtn")) : [];
    var pauseBtn = document.getElementById("heroPause");
    var reduce = prefersReduced();
    var index = 0;
    var timer = null;
    var paused = false;

    media.classList.add("has-slides");
    if (nav) nav.hidden = false;

    if (pauseBtn) {
      pauseBtn.hidden = reduce;
      pauseBtn.addEventListener("click", function () {
        paused = !paused;
        var idLabel = paused ? "Putar slideshow" : "Jeda slideshow";
        var enLabel = paused ? "Play slideshow" : "Pause slideshow";
        pauseBtn.setAttribute("data-id-aria-label", idLabel);
        pauseBtn.setAttribute("data-en-aria-label", enLabel);
        pauseBtn.setAttribute("aria-label", currentLang() === "en" ? enLabel : idLabel);
        if (nav) nav.classList.toggle("is-paused", paused);
        if (paused) {
          stop();
        } else {
          start();
        }
      });
    }

    function paint() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-pressed", i === index ? "true" : "false");
      });
    }

    function stop() {
      if (timer) {
        window.clearTimeout(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (reduce || paused) return;
      timer = window.setTimeout(function () {
        index = (index + 1) % slides.length;
        paint();
        start();
      }, 6500);
    }

    function goTo(i) {
      index = ((i % slides.length) + slides.length) % slides.length;
      paint();
      start();
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        goTo(i);
      });
    });

    paint();
    start();
  }

  /* ---------------- Counters ---------------- */
  function initCounters() {
    var elements = document.querySelectorAll(
      ".hero-stat b, .page-hero__meta b, .stat-row b"
    );
    if (!elements.length || prefersReduced()) return;

    function prepare(el) {
      var node = null;
      for (var i = 0; i < el.childNodes.length; i++) {
        var child = el.childNodes[i];
        if (child.nodeType === 3 && /\d/.test(child.nodeValue)) {
          node = child;
          break;
        }
      }
      if (!node) return null;

      var raw = node.nodeValue;
      var match = raw.match(/^(\s*)(\d+(?:[.,]\d+)?)([\s\S]*)$/);
      if (!match) return null;

      var numStr = match[2];
      var value = parseFloat(numStr.replace(",", "."));
      if (!isFinite(value) || value > 100000) return null;
      if (/\d/.test(match[3])) return null;

      var decimals = 0;
      var decimalSep = ".";
      if (/[.,]\d+$/.test(numStr)) {
        decimals = numStr.split(/[.,]/)[1].length;
        decimalSep = numStr.indexOf(",") !== -1 ? "," : ".";
      }
      if (decimals > 2) return null;

      return {
        el: el,
        node: node,
        raw: raw,
        value: value,
        decimals: decimals,
        decimalSep: decimalSep,
        prefix: match[1],
        suffix: match[3],
        done: false,
      };
    }

    function run(job) {
      if (job.done) return;
      job.done = true;
      var duration = job.value >= 1000 ? 1700 : job.value >= 100 ? 1300 : 900;
      var started = 0;

      function frame(ts) {
        if (!started) started = ts;
        var p = Math.min(1, (ts - started) / duration);
        var eased = 1 - Math.pow(1 - p, 4);
        var shown = job.decimals
          ? (job.value * eased).toFixed(job.decimals)
          : String(Math.round(job.value * eased));
        if (job.decimals && job.decimalSep === ",") shown = shown.replace(".", ",");
        job.node.nodeValue = job.prefix + shown + job.suffix;
        if (p < 1) {
          window.requestAnimationFrame(frame);
        } else {
          job.node.nodeValue = job.raw;
        }
      }
      window.requestAnimationFrame(frame);
    }

    var jobs = [];
    Array.prototype.forEach.call(elements, function (el) {
      var job = prepare(el);
      if (job) {
        job.order = jobs.length;
        jobs.push(job);
      }
    });
    if (!jobs.length) return;

    jobs.forEach(function (job) {
      var zero = job.decimals
        ? "0" + job.decimalSep + new Array(job.decimals + 1).join("0")
        : "0";
      job.node.nodeValue = job.prefix + zero + job.suffix;
    });

    if (!("IntersectionObserver" in window)) {
      window.setTimeout(function () {
        jobs.forEach(run);
      }, 500);
      return;
    }

    var initial = [];
    var rest = [];
    Array.prototype.forEach.call(jobs, function (job) {
      job.el.__countJob = job;
      var rect = job.el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        initial.push(job);
      } else {
        rest.push(job);
      }
    });

    if (initial.length) {
      window.setTimeout(function () {
        initial.forEach(function (job, i) {
          window.setTimeout(function () {
            run(job);
          }, i * 110);
        });
      }, 360);
    }

    if (!rest.length) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var job = entry.target.__countJob;
          io.unobserve(entry.target);
          if (!job) return;
          window.setTimeout(function () {
            run(job);
          }, 90 + i * 90);
        });
      },
      { threshold: 0.5 }
    );

    rest.forEach(function (job) {
      io.observe(job.el);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------------- Project filter ---------------- */
  function initFilters() {
    var filters = document.querySelectorAll(".filter");
    var cards = document.querySelectorAll("[data-cat]");
    if (!filters.length || !cards.length) return;

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter");
        filters.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        cards.forEach(function (card) {
          var show = cat === "all" || card.getAttribute("data-cat") === cat;
          card.hidden = !show;
        });
      });
    });
  }

  /* ---------------- Service side nav ---------------- */
  function initServiceNav() {
    var nav = document.querySelector(".svc-nav");
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
    var sections = links
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);
    if (!sections.length) return;

    var ticking = false;
    function update() {
      ticking = false;
      var line = window.innerHeight * 0.32;
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
      links.forEach(function (link) {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === "#" + current.id
        );
      });
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", update);
    update();
  }

  /* ---------------- Process showcase (scroll-driven 3-layer sticky + idle timer) ----------------
     Architecture:
       .process-section  (relative, isolation)
         .process-track  (height: 350vh, NO overflow)
           .process-sticky (sticky top-0, h-screen, flex center)
             .process-showcase (our 2-col content)
     Logic:
       - Desktop (≥901×720): scroll progress through .process-track maps 0→100% → steps 1→4
         Progress = (scrollY - trackOffsetY) / (trackHeight - vh), clamped 0..1
         trackOffsetY = track's document Y position (fixed)
       - Fallback timer: when in viewport & idle ≥1.5s, auto-advance every 3.5s (loops)
       - Mobile/short: sticky disabled, normal flow, timer still runs if visible
  */
  function initProcess() {
    var showcase = document.querySelector(".process-showcase");
    if (!showcase) return;

    var track = document.getElementById("processTrack");
    var section = document.getElementById("processSection");
    var tabs = Array.prototype.slice.call(showcase.querySelectorAll(".process-tab"));
    var slides = Array.prototype.slice.call(showcase.querySelectorAll(".process-slide"));
    if (!tabs.length) return;

    var STEP_MS = 3500;
    var IDLE_MS = 1500;
    var MAX = tabs.length - 1;
    var reduce = prefersReduced();
    var pinMq = window.matchMedia("(min-width: 901px)");

    var index = 0;
    var visible = !("IntersectionObserver" in window);
    var held = false;
    var scrollActive = false;
    var lastScrollAt = 0;
    var timer = null;
    var idleTimer = null;
    var startedAt = 0;
    var remaining = STEP_MS;
    var raf = null;

    // Pre-compute track document offset (doesn't change unless layout shifts)
    var trackOffsetY = 0;
    var trackHeight = 0;
    function measureTrack() {
      if (track) {
        trackOffsetY = track.getBoundingClientRect().top + window.scrollY;
        trackHeight = track.offsetHeight;
      }
    }
    measureTrack();

    function clamp(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function paint(i) {
      index = clamp(i, 0, MAX);
      tabs.forEach(function (tab, n) {
        tab.classList.toggle("is-active", n === index);
        tab.classList.toggle("is-done", n < index);
        tab.setAttribute("aria-selected", n === index ? "true" : "false");
      });
      slides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === index);
        slide.setAttribute("aria-hidden", n === index ? "false" : "true");
      });
    }

    function syncPaused() {
      var paused = held || !visible || document.hidden || scrollActive || (Date.now() - lastScrollAt < IDLE_MS);
      showcase.classList.toggle("is-paused", paused);
      return !paused;
    }

    function canRunTimer() {
      return !reduce && visible && !held && !document.hidden && !scrollActive && (Date.now() - lastScrollAt >= IDLE_MS);
    }

    function startTimer() {
      if (timer || !canRunTimer()) return;
      startedAt = Date.now();
      timer = window.setTimeout(tick, remaining);
    }

    function pauseTimer() {
      if (!timer) return;
      window.clearTimeout(timer);
      timer = null;
      remaining = Math.max(400, remaining - (Date.now() - startedAt));
    }

    function clearTimers() {
      if (timer) { window.clearTimeout(timer); timer = null; }
      if (idleTimer) { window.clearTimeout(idleTimer); idleTimer = null; }
    }

    /* Idle mode: advance one step, loop back to first after last. */
    function tick() {
      timer = null;
      if (!canRunTimer()) {
        if (!reduce && visible && !held && !document.hidden && !scrollActive) {
          startedAt = Date.now();
          remaining = 500;
          timer = window.setTimeout(tick, remaining);
        }
        syncPaused();
        return;
      }
      remaining = STEP_MS;
      paint((index + 1) % tabs.length);
      syncPaused();
      startTimer();
    }

    function restartTimer() {
      clearTimers();
      remaining = STEP_MS;
      syncPaused();
      startTimer();
    }

    function goTo(i) {
      paint(i);
      restartTimer();
    }

    /* --- Scroll-driven step mapping (desktop only) --- */
    function updateFromScroll() {
      if (!track || !pinMq.matches) return;
      measureTrack(); // re-measure in case of layout shift
      var vh = window.innerHeight;
      var totalScroll = trackHeight - vh;
      if (totalScroll <= 0) return;
      // Progress 0..1 as we scroll through the track's height
      var progress = clamp((window.scrollY - trackOffsetY) / totalScroll, 0, 1);
      // Map 0-25% → 0, 25-50% → 1, 50-75% → 2, 75-100% → 3
      var target = clamp(Math.floor(progress * tabs.length), 0, MAX);
      if (target !== index) {
        paint(target);
        // scroll took over: drop the old countdown so the idle timer restarts a full 3.5s
        if (timer) { window.clearTimeout(timer); timer = null; }
        remaining = STEP_MS;
      }
    }

    function onScroll() {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = null;
        scrollActive = true;
        lastScrollAt = Date.now();
        updateFromScroll();
        syncPaused();
        if (idleTimer) window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(function () {
          idleTimer = null;
          scrollActive = false;
          syncPaused();
          startTimer();
        }, IDLE_MS);
      });
    }

    function resetScrollTracking() {
      measureTrack();
      scrollActive = false;
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        goTo(i);
      });
    });
    showcase.addEventListener("mouseenter", function () {
      held = true;
      pauseTimer();
      syncPaused();
    });
    showcase.addEventListener("mouseleave", function () {
      held = false;
      syncPaused();
      startTimer();
    });
    showcase.addEventListener("focusin", function () {
      held = true;
      pauseTimer();
      syncPaused();
    });
    showcase.addEventListener("focusout", function (e) {
      if (!showcase.contains(e.relatedTarget)) {
        held = false;
        syncPaused();
        startTimer();
      }
    });
    showcase.addEventListener("keydown", function (e) {
      if (!e.target.classList || !e.target.classList.contains("process-tab")) return;
      var next = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = index + 1;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = index - 1;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = MAX;
      if (next === null) return;
      e.preventDefault();
      goTo(next);
      tabs[index].focus();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) {
            syncPaused();
            startTimer();
          } else {
            pauseTimer();
            showcase.classList.add("is-paused");
          }
        },
        { threshold: 0.1 }
      ).observe(showcase);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resetScrollTracking);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        pauseTimer();
        showcase.classList.add("is-paused");
      } else {
        syncPaused();
        startTimer();
      }
    });
    if (pinMq.addEventListener) {
      pinMq.addEventListener("change", resetScrollTracking);
    } else if (pinMq.addListener) {
      pinMq.addListener(resetScrollTracking);
    }

    // Preload images for flicker-free crossfade
    slides.forEach(function (slide) {
      var img = slide.querySelector("img");
      if (img && img.src) {
        var pre = new Image();
        pre.src = img.src;
      }
    });

    paint(0);
    showcase.style.setProperty("--step-ms", STEP_MS + "ms");
    showcase.classList.add("is-live");
    syncPaused();
    startTimer();
  }

  /* ---------------- Contact form -> WhatsApp ---------------- */
  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    var status = document.getElementById("formStatus");
    var lang = function () {
      return currentLang();
    };

    function collect() {
      if (!form.checkValidity()) {
        form.reportValidity();
        return null;
      }
      var data = new FormData(form);
      var serviceSelect = form.querySelector("#service");
      return {
        name: (data.get("name") || "").toString().trim(),
        company: (data.get("company") || "").toString().trim(),
        email: (data.get("email") || "").toString().trim(),
        phone: (data.get("phone") || "").toString().trim(),
        service: (serviceSelect && serviceSelect.selectedOptions[0]
          ? serviceSelect.selectedOptions[0].textContent
          : data.get("service") || ""
        ).trim(),
        message: (data.get("message") || "").toString().trim(),
      };
    }

    function buildLines(entry, isEn) {
      return [
        isEn ? "Quotation request — PT Unggul Pawenang Sentosa" : "Permintaan penawaran — PT Unggul Pawenang Sentosa",
        "",
        (isEn ? "Name: " : "Nama: ") + entry.name,
        (isEn ? "Company: " : "Perusahaan: ") + entry.company,
        "Email: " + entry.email,
        (isEn ? "Phone: " : "Telepon: ") + entry.phone,
        (isEn ? "Service: " : "Layanan: ") + entry.service,
        "",
        (isEn ? "Message:" : "Pesan:"),
        entry.message,
      ];
    }

    function show(text, ok) {
      if (!status) return;
      status.className = "form-status is-visible " + (ok ? "is-ok" : "is-error");
      status.textContent = text;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var entry = collect();
      if (!entry) return;
      var isEn = lang() === "en";
      var url =
        "https://wa.me/62818116968?text=" + encodeURIComponent(buildLines(entry, isEn).join("\n"));
      var win = null;
      try {
        win = window.open(url, "_blank");
      } catch (err) {}
      if (win) {
        win.opener = null;
        show(
          isEn
            ? "Opening WhatsApp with your request. If it does not open, use the email button below."
            : "Membuka WhatsApp dengan ringkasan permintaan Anda. Jika tidak terbuka, gunakan tombol email di bawah.",
          true
        );
      } else {
        // Pop-up blocked (common in in-app browsers): open WhatsApp in this tab.
        show(
          isEn ? "Opening WhatsApp in this tab..." : "Membuka WhatsApp di tab ini...",
          true
        );
        window.location.href = url;
      }
    });

    var emailBtn = document.getElementById("formEmail");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        var entry = collect();
        if (!entry) return;
        var isEn = lang() === "en";
        var lines = buildLines(entry, isEn);
        var subject = isEn
          ? "Quotation request — " + (entry.company || entry.name)
          : "Permintaan penawaran — " + (entry.company || entry.name);
        window.location.href =
          "mailto:sales@upscompany.co.id?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(lines.slice(2).join("\n"));
        show(
          isEn
            ? "Opening your email app. If nothing happens, email sales@upscompany.co.id."
            : "Membuka aplikasi email Anda. Jika tidak terbuka, kirim email ke sales@upscompany.co.id.",
          true
        );
      });
    }
  }

  /* ---------------- Footer year ---------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    initLang();
    initPageTransitions();
    initHeader();
    initMenu();
    initHeroSlides();
    initCounters();
    initReveal();
    initFilters();
    initServiceNav();
    initProcess();
    initForm();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
