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

  /* ---------- 5. Hero visual: interactive lifecycle ring ----------
     Click / tap / keyboard-select a stage to show a one-line summary.
     Edit the "stages" list to change labels or wording.            */
  function buildOrbit() {
    var group = doc.querySelector(".orbit .nodes");
    if (!group) return;
    var NS = "http://www.w3.org/2000/svg";
    var stages = [
      { label: "Strategy",           core: ["Strategy", ""],           text: "Connect Sales Incentive Program design with GTM priorities and revenue objectives at InMobi." },
      { label: "Revenue Targets",    core: ["Revenue", "Targets"],      text: "Aligned revenue targets, GTM capacity, quotas and compensation structures at Mindtickle." },
      { label: "GTM Planning",       core: ["GTM", "Planning"],         text: "Led GTM capacity-planning and quota-deployment activities during fiscal planning cycles." },
      { label: "Quotas",             core: ["Quotas", ""],              text: "Deployed quotas and analyzed historical attainment patterns to find structural plan improvements." },
      { label: "Incentive Design",   core: ["Incentive", "Design"],     text: "Modelled incentive weightages across New Logo, Expansion and Hybrid seller roles, informed by SaaS benchmarks." },
      { label: "Governance",         core: ["Governance", ""],          text: "Built SIP Terms & Conditions with Finance and Legal, strengthening governance and audit readiness." },
      { label: "Data & Systems",     core: ["Data &", "Systems"],       text: "Define source-data requirements across Salesforce, reporting and compensation systems (CaptivateIQ, SPIFF)." },
      { label: "Payout & Reporting", core: ["Payout &", "Reporting"],   text: "Supported 360+ sales professionals on comp plans across Kaseya, Mindtickle and InMobi, with Power BI payout reporting." }
    ];
    var cx = 280, cy = 260, r = 175, lr = 196;
    var nodes = [];
    var stepEl = doc.getElementById("orbit-step");
    var textEl = doc.getElementById("orbit-text");
    var core1 = doc.getElementById("core-l1");
    var core2 = doc.getElementById("core-l2");
    var autoTimer = null, active = -1;

    function select(i) {
      active = i;
      nodes.forEach(function (n, k) {
        n.classList.toggle("is-active", k === i);
        n.setAttribute("aria-pressed", String(k === i));
      });
      var st = stages[i];
      if (stepEl) stepEl.textContent = "0" + (i + 1) + " · " + st.label;
      if (textEl) textEl.textContent = st.text;
      if (core1 && core2) {
        core1.textContent = st.core[0];
        core2.textContent = st.core[1];
        // centre single-word labels vertically
        core1.setAttribute("y", st.core[1] ? "254" : "265");
      }
    }

    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    stages.forEach(function (st, i) {
      var angle = (-90 + i * (360 / stages.length)) * Math.PI / 180;
      var x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
      var lx = cx + lr * Math.cos(angle), ly = cy + lr * Math.sin(angle);
      var cos = Math.cos(angle);

      var g = doc.createElementNS(NS, "g");
      g.setAttribute("class", "node");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", st.label);
      g.setAttribute("aria-pressed", "false");
      g.style.animationDelay = (0.5 + i * 0.22) + "s";

      var hit = doc.createElementNS(NS, "circle");      // large invisible tap target
      hit.setAttribute("cx", x.toFixed(1)); hit.setAttribute("cy", y.toFixed(1)); hit.setAttribute("r", "26");
      hit.setAttribute("class", "node-hit");
      g.appendChild(hit);

      var ring = doc.createElementNS(NS, "circle");     // halo on active
      ring.setAttribute("cx", x.toFixed(1)); ring.setAttribute("cy", y.toFixed(1)); ring.setAttribute("r", "13");
      ring.setAttribute("class", "node-halo");
      g.appendChild(ring);

      var dot = doc.createElementNS(NS, "circle");
      dot.setAttribute("cx", x.toFixed(1)); dot.setAttribute("cy", y.toFixed(1)); dot.setAttribute("r", "6.5");
      dot.setAttribute("class", "node-dot");
      g.appendChild(dot);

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
      label.textContent = st.label;
      g.appendChild(label);

      g.addEventListener("click", function () { stopAuto(); select(i); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); stopAuto(); select(i); }
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); stopAuto(); var n = (i + 1) % stages.length; select(n); nodes[n].focus(); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); stopAuto(); var p = (i - 1 + stages.length) % stages.length; select(p); nodes[p].focus(); }
      });

      group.appendChild(g);
      nodes.push(g);
    });

    // Gentle auto-tour until the visitor interacts (skipped for reduced motion)
    if (!reduceMotion) {
      var k = 0;
      setTimeout(function () {
        if (active !== -1) return;
        select(0);
        autoTimer = setInterval(function () { k = (k + 1) % stages.length; select(k); }, 3200);
      }, 2400);
    }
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
    // Show "Approach & Execution" bullets as a numbered step flow
    content.querySelectorAll(".cs-sec").forEach(function (sec) {
      var h = sec.querySelector("h3");
      if (h && /Approach|What I did/.test(h.textContent)) {
        sec.querySelectorAll("ul:not(.chips)").forEach(function (ul) { ul.classList.add("cs-steps"); });
      }
    });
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
    btn.addEventListener("click", function (e) { e.preventDefault(); openCase(btn.getAttribute("data-case"), btn); });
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
