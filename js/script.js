/* =====================================================================
   Andan M — Portfolio interactions (vanilla JS, no dependencies)
   1 Config links · 2 Header & mobile nav · 3 Scroll-spy · 4 Reveal
   5 Hero visual · 6 Case-study modal · 7 Misc
   ===================================================================== */
(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cfg = window.SITE_CONFIG || {};

  /* ---------- 1. Apply links from js/config.js ---------- */
  function applyConfig() {
    doc.querySelectorAll('[data-config="linkedin"]').forEach(function (el) {
      if (cfg.linkedin) { el.href = cfg.linkedin; el.hidden = false; } else { el.hidden = true; }
    });
    doc.querySelectorAll('[data-config="email"]').forEach(function (el) {
      if (cfg.email) { el.href = "mailto:" + cfg.email; el.hidden = false; } else { el.hidden = true; }
    });
    doc.querySelectorAll('[data-config="resume"]').forEach(function (el) {
      if (cfg.resumeUrl) { el.href = cfg.resumeUrl; el.hidden = false; } else { el.hidden = true; }
    });
  }

  /* ---------- 2. Header & mobile navigation ---------- */
  var header = doc.querySelector(".site-header");
  var toggle = doc.querySelector(".nav-toggle");
  var menu = doc.getElementById("nav-menu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    doc.addEventListener("click", function (e) {
      if (menu.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setMenu(false);
    });
  }

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Scroll-spy (highlights current nav item) ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav-link"));
  var linkFor = {};
  navLinks.forEach(function (a) { linkFor[a.getAttribute("href").slice(1)] = a; });
  // Tools/Education sit between Journey and Contact; map them to Journey.
  var spyTargets = ["home", "about", "experience", "expertise", "projects", "journey", "tools", "contact"]
    .map(function (id) { return doc.getElementById(id); })
    .filter(Boolean);

  function setActive(id) {
    if (id === "tools") id = "journey";
    navLinks.forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
    if (linkFor[id]) { linkFor[id].classList.add("active"); linkFor[id].setAttribute("aria-current", "true"); }
  }

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    spyTargets.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 4. Reveal-on-scroll ---------- */
  var reveals = doc.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, i) {
      // gentle stagger for siblings in grids
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(idx, 5) * 60 + "ms";
      revealer.observe(el);
    });
  }

  /* ---------- 5. Hero visual: lifecycle nodes around the ring ---------- */
  function buildOrbit() {
    var group = doc.querySelector(".orbit .nodes");
    if (!group) return;
    var NS = "http://www.w3.org/2000/svg";
    var labels = ["Strategy", "Revenue Targets", "GTM Planning", "Quotas", "Incentive Design", "Governance", "Data & Systems", "Payout & Reporting"];
    var cx = 280, cy = 260, r = 175, lr = 196;
    var dots = [];

    labels.forEach(function (text, i) {
      var angle = (-90 + i * (360 / labels.length)) * Math.PI / 180;
      var x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
      var lx = cx + lr * Math.cos(angle), ly = cy + lr * Math.sin(angle);
      var cos = Math.cos(angle);

      var g = doc.createElementNS(NS, "g");
      g.setAttribute("class", "node");
      g.style.animationDelay = (0.5 + i * 0.22) + "s";

      var dot = doc.createElementNS(NS, "circle");
      dot.setAttribute("cx", x.toFixed(1)); dot.setAttribute("cy", y.toFixed(1)); dot.setAttribute("r", "6");
      dot.setAttribute("class", "node-dot");
      g.appendChild(dot); dots.push(dot);

      var anchor = Math.abs(cos) < 0.2 ? "middle" : (cos > 0 ? "start" : "end");
      var dy = Math.abs(cos) < 0.2 ? (Math.sin(angle) < 0 ? -10 : 22) : 4;

      var num = doc.createElementNS(NS, "text");
      num.setAttribute("x", lx.toFixed(1)); num.setAttribute("y", (ly + dy - 15).toFixed(1));
      num.setAttribute("text-anchor", anchor); num.setAttribute("class", "node-num");
      num.textContent = "0" + (i + 1);
      g.appendChild(num);

      var label = doc.createElementNS(NS, "text");
      label.setAttribute("x", lx.toFixed(1)); label.setAttribute("y", (ly + dy).toFixed(1));
      label.setAttribute("text-anchor", anchor); label.setAttribute("class", "node-label");
      label.textContent = text;
      g.appendChild(label);

      group.appendChild(g);
    });

    if (reduceMotion) { dots.forEach(function (d) { d.classList.add("is-on"); }); return; }
    var current = 0;
    setInterval(function () {
      dots.forEach(function (d, i) { d.classList.toggle("is-on", i <= current); });
      current = (current + 1) % (dots.length + 2);
    }, 900);
  }
  buildOrbit();

  /* ---------- 6. Case-study modal ---------- */
  var modal = doc.getElementById("case-modal");
  var content = doc.getElementById("case-content");
  var panel = modal ? modal.querySelector(".modal-panel") : null;
  var triggers = Array.prototype.slice.call(doc.querySelectorAll("[data-case]"));
  var order = triggers.map(function (b) { return b.getAttribute("data-case"); });
  var currentIndex = -1;
  var lastFocus = null;

  function render(id) {
    var tpl = doc.getElementById(id);
    if (!tpl || !content) return false;
    content.innerHTML = "";
    content.appendChild(tpl.content.cloneNode(true));
    currentIndex = order.indexOf(id);
    if (panel) panel.scrollTop = 0;
    try { history.replaceState(null, "", "#" + id); } catch (e) { /* file:// or sandbox */ }
    return true;
  }

  function openCase(id, opener) {
    if (!modal || !render(id)) return;
    lastFocus = opener || doc.activeElement;
    modal.hidden = false;
    doc.body.classList.add("modal-open");
    // next frame so the CSS transition runs
    requestAnimationFrame(function () {
      modal.classList.add("open");
      panel.focus({ preventScroll: true });
    });
  }

  function closeCase() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    doc.body.classList.remove("modal-open");
    try { history.replaceState(null, "", "#projects"); } catch (e) { /* ignore */ }
    setTimeout(function () { modal.hidden = true; content.innerHTML = ""; }, reduceMotion ? 0 : 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function step(dir) {
    if (currentIndex < 0) return;
    var next = (currentIndex + dir + order.length) % order.length;
    render(order[next]);
    panel.focus({ preventScroll: true });
  }

  triggers.forEach(function (btn) {
    btn.addEventListener("click", function () { openCase(btn.getAttribute("data-case"), btn); });
  });

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeCase();
      var s = e.target.closest("[data-step]");
      if (s) step(parseInt(s.getAttribute("data-step"), 10));
    });

    doc.addEventListener("keydown", function (e) {
      if (modal.hidden) {
        if (e.key === "Escape") setMenu(false);
        return;
      }
      if (e.key === "Escape") { e.preventDefault(); closeCase(); }
      if (e.key === "Tab") trapFocus(e);
    });
  }

  function trapFocus(e) {
    var focusables = panel.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && (doc.activeElement === first || doc.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  // Deep link: index.html#cs-inmobi opens that case study directly
  function openFromHash() {
    var id = (location.hash || "").slice(1);
    if (id && order.indexOf(id) !== -1) {
      var p = doc.getElementById("projects");
      if (p) p.scrollIntoView();
      openCase(id, doc.querySelector('[data-case="' + id + '"]'));
    }
  }

  /* ---------- 7. Misc ---------- */
  var year = doc.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  applyConfig();
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
})();
