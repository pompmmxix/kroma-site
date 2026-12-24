/* Phone-only install bar (_includes/install-bar.html).
   Closing it is remembered in sessionStorage until the tab is closed;
   nothing else is stored and nothing is sent. */
(function () {
  "use strict";
  var KEY = "kroma-install-bar-closed";
  var bar = document.getElementById("install-bar");
  if (!bar || !("IntersectionObserver" in window)) return;

  var ua = navigator.userAgent;
  var os = /iPhone|iPod/.test(ua) ? "ios" : /Android/.test(ua) && /Mobile/.test(ua) ? "android" : "";
  var button = os && bar.querySelector('[data-os="' + os + '"]');
  if (!button) return;
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) { /* storage blocked */ }

  button.hidden = false;
  var closed = false;
  var after = bar.dataset.after ? document.querySelector(bar.dataset.after) : null;
  var others = document.querySelectorAll(".test-cta .cta-row, .app-buttons");
  var first = document.querySelector(".test-cta .cta-row");
  var onScreen = new Set();
  var pastFirst = false;

  function update() {
    var show = !closed && pastFirst && onScreen.size === 0 && !(after && after.hidden);
    bar.hidden = !show;
    document.body.classList.toggle("has-install-bar", show);
  }

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) onScreen.add(e.target); else onScreen.delete(e.target);
    });
    update();
  });
  others.forEach(function (el) { seen.observe(el); });

  /* The area watched here runs from the top of the screen to far below it,
     so the first buttons only leave it by scrolling off the top. That also
     catches a jump straight past them, such as a link to a section. */
  if (first) {
    new IntersectionObserver(function (entries) {
      pastFirst = !entries[entries.length - 1].isIntersecting;
      update();
    }, { rootMargin: "0px 0px 1000000px 0px" }).observe(first);
  } else {
    pastFirst = true;
  }

  if (after) new MutationObserver(update).observe(after, { attributes: true, attributeFilter: ["hidden"] });

  bar.querySelector(".install-bar-close").addEventListener("click", function () {
    closed = true;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* storage blocked */ }
    update();
  });
})();
