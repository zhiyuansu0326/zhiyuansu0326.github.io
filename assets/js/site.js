(function () {
  "use strict";

  var root = document.documentElement;
  var backToTop = document.getElementById("back-to-top");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function syncScrollState() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (backToTop) backToTop.classList.toggle("is-visible", scrollTop > 420);
  }

  syncScrollState();
  window.addEventListener("scroll", syncScrollState, { passive: true });

  // Fade-in: blocks rise into place one after another the first time they
  // come into view. The head script turns this on (html.reveal); if this
  // file never runs, it turns it off again so nothing stays hidden.
  if (root.classList.contains("reveal")) {
    root.classList.add("reveal-ready");
    var revealer = new IntersectionObserver(function (entries) {
      var step = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var block = entry.target;
        block.style.transitionDelay = Math.min(step++, 4) * 110 + "ms";
        block.classList.add("is-in");
        revealer.unobserve(block);
        block.addEventListener("transitionend", function clearDelay(event) {
          if (event.propertyName !== "opacity") return;
          block.style.transitionDelay = "";
          block.removeEventListener("transitionend", clearDelay);
        });
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(
      ".hero-text, .print, #main-content > .page-head, #main-content > .sec, #main-content > .duo > div > .sec"
    ).forEach(function (block) {
      revealer.observe(block);
    });
  }

  // The sky follows the visitor's local time: dawn 5-8, day 8-17, dusk 17-20,
  // night 20-5. The button steps through the four skies; a chosen sky is kept
  // for the session. The inline script in site-head.html sets the first sky.
  var SKIES = ["dawn", "day", "dusk", "night"];
  var SKY_NAMES = { dawn: "Dawn", day: "Day", dusk: "Dusk", night: "Night" };
  var skyToggle = document.querySelector(".yoru-toggle");
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function skyForHour(hour) {
    if (hour < 5) return "night";
    if (hour < 8) return "dawn";
    if (hour < 17) return "day";
    if (hour < 20) return "dusk";
    return "night";
  }

  function storedSky() {
    try {
      var sky = sessionStorage.getItem("sky");
      return SKIES.indexOf(sky) !== -1 ? sky : null;
    } catch (e) {
      return null;
    }
  }

  function applySky(sky) {
    SKIES.forEach(function (name) {
      if (name !== "day") root.classList.toggle(name, name === sky);
    });
    root.setAttribute("data-sky", sky);
    if (skyToggle) {
      var next = SKIES[(SKIES.indexOf(sky) + 1) % SKIES.length];
      var label = "Sky: " + SKY_NAMES[sky] + ". Change to " + SKY_NAMES[next];
      skyToggle.setAttribute("aria-label", label);
      skyToggle.title = label;
    }
    if (themeColor) {
      themeColor.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim() || "#fbfaf7");
    }
  }

  // Changing the sky repaints the whole page (and the light/dark switches
  // repaint every line of text), which is too heavy to animate property by
  // property. Instead the browser snapshots the page before and after and
  // crossfades the two pictures, so every colour turns together and each
  // frame is cheap. CSS transitions are held off meanwhile, so the "after"
  // picture is final. Without View Transitions (or with reduced motion,
  // or a hidden tab) the sky changes at once.
  function changeSky(sky, duration) {
    root.classList.add("sky-shifting");
    var done = function () { root.classList.remove("sky-shifting"); };
    if (document.startViewTransition && !reduceMotion && !document.hidden) {
      root.style.setProperty("--sky-fade", duration + "ms");
      document.startViewTransition(function () { applySky(sky); }).finished.then(done, done);
    } else {
      root.style.setProperty("--sky-fade", "0ms");
      applySky(sky);
      getComputedStyle(document.body).backgroundColor;
      window.requestAnimationFrame(function () { window.requestAnimationFrame(done); });
    }
  }

  applySky(root.getAttribute("data-sky") || storedSky() || skyForHour(new Date().getHours()));

  if (skyToggle) {
    skyToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-sky") || "day";
      var next = SKIES[(SKIES.indexOf(current) + 1) % SKIES.length];
      try { sessionStorage.setItem("sky", next); } catch (e) {}
      changeSky(next, 1100);
    });
  }

  // If the page stays open across 05:00, 08:00, 17:00 or 20:00, let the sky
  // turn with it, slowly.
  window.setInterval(function () {
    if (storedSky()) return;
    var sky = skyForHour(new Date().getHours());
    if (sky !== root.getAttribute("data-sky")) changeSky(sky, 3000);
  }, 60000);

  var pubTabs = document.querySelectorAll(".pub-tab");
  pubTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var filter = tab.getAttribute("data-filter");
      pubTabs.forEach(function (other) {
        other.setAttribute("aria-pressed", other === tab ? "true" : "false");
      });
      document.querySelectorAll("[data-group]").forEach(function (group) {
        group.hidden = filter !== "all" && group.getAttribute("data-group") !== filter;
      });
    });
  });

  // BibTeX: the button under each paper opens its entry; Copy puts the
  // entry on the clipboard.
  document.querySelectorAll(".bib-toggle").forEach(function (toggle) {
    var panel = document.getElementById(toggle.getAttribute("aria-controls"));
    if (!panel) return;
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      panel.hidden = open;
    });
  });

  function copyWithSelection(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(area);
    return ok;
  }

  // Prefer the Clipboard API; if it is missing or refused, fall back to the
  // older selection-based copy.
  function copyText(text) {
    var fallback = function () {
      return copyWithSelection(text) ? Promise.resolve() : Promise.reject();
    };
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(fallback);
    }
    return fallback();
  }

  document.querySelectorAll(".bib-copy").forEach(function (button) {
    var code = button.parentElement.querySelector("code");
    var timer = null;
    button.addEventListener("click", function () {
      copyText(code.textContent).then(function () {
        button.textContent = "Copied";
      }, function () {
        button.textContent = "Selected";
        var range = document.createRange();
        range.selectNodeContents(code);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      });
      clearTimeout(timer);
      timer = setTimeout(function () { button.textContent = "Copy"; }, 1600);
    });
  });

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  var qrModal = document.getElementById("qr-modal");
  var qrImage = document.getElementById("qr-modal-image");
  var qrTitle = document.getElementById("qr-modal-title");
  var qrClose = document.querySelector(".qr-modal-close");
  var qrTriggers = document.querySelectorAll(".social-qr-trigger");
  var activeQrTrigger = null;
  var qrScrollPosition = 0;

  function restoreQrScroll() {
    var previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: qrScrollPosition, left: 0, behavior: "auto" });
    if (previousScrollBehavior) {
      root.style.scrollBehavior = previousScrollBehavior;
    } else {
      root.style.removeProperty("scroll-behavior");
    }
  }

  function preventQrScroll(event) {
    event.preventDefault();
  }

  function preventQrKeyScroll(event) {
    var scrollKeys = ["ArrowDown", "ArrowUp", "End", "Home", "PageDown", "PageUp", " "];
    var isInteractiveSpace = event.key === " " && event.target.closest && event.target.closest("a, button, input, select, textarea");
    if (scrollKeys.indexOf(event.key) !== -1 && !isInteractiveSpace) event.preventDefault();
  }

  function lockQrScroll() {
    document.addEventListener("wheel", preventQrScroll, { passive: false });
    document.addEventListener("touchmove", preventQrScroll, { passive: false });
    document.addEventListener("keydown", preventQrKeyScroll);
  }

  function unlockQrScroll() {
    document.removeEventListener("wheel", preventQrScroll);
    document.removeEventListener("touchmove", preventQrScroll);
    document.removeEventListener("keydown", preventQrKeyScroll);
  }

  if (qrModal && qrImage && qrTitle && qrClose && qrTriggers.length) {
    qrTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var title = trigger.getAttribute("data-qr-title") || "QR Code";
        qrImage.src = trigger.getAttribute("data-qr-src");
        qrImage.alt = title + " QR code";
        qrTitle.textContent = title;
        activeQrTrigger = trigger;
        qrScrollPosition = window.scrollY || document.documentElement.scrollTop;
        trigger.blur();
        lockQrScroll();
        qrModal.showModal();
        qrClose.focus({ preventScroll: true });
      });
    });

    qrClose.addEventListener("click", function () { qrModal.close(); });
    qrModal.addEventListener("click", function (event) {
      if (event.target === qrModal) qrModal.close();
    });
    qrModal.addEventListener("close", function () {
      qrImage.removeAttribute("src");
      qrImage.alt = "";
      var triggerToRestore = activeQrTrigger;
      activeQrTrigger = null;
      // Let the native dialog finish restoring focus before releasing the page.
      window.setTimeout(function () {
        unlockQrScroll();
        restoreQrScroll();
        if (triggerToRestore) triggerToRestore.focus({ preventScroll: true });
        syncScrollState();
      }, 50);
    });
  }
})();
