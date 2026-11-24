/* Is file ko badalne ki zarurat nahi. Saara content "content.js" mein hai. */
(function () {
  var S = window.SITE, B = S.business;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var waLink = function (num, text) { return "https://wa.me/" + num + (text ? "?text=" + encodeURIComponent(text) : ""); };
  var tel = function (p) { return "tel:" + String(p).replace(/[^+\d]/g, ""); };
  var each = function (sel, fn) { $$(sel).forEach(fn); };

  /* ---------- Basic text & links ---------- */
  each("[data-bind]", function (el) { var v = B[el.dataset.bind]; if (v) el.textContent = v; });
  each("[data-wa]", function (a) { a.href = waLink(B.mainWhatsapp, "Hello, I would like a quote for work in Dubai."); a.target = "_blank"; a.rel = "noopener"; });
  each("[data-call]", function (a) { a.href = tel(B.mainPhone); });
  each("[data-email]", function (a) { a.href = "mailto:" + B.email; a.textContent = B.email; });
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
  var map = $("#map"); if (map) map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(B.mapQuery) + "&z=14&output=embed";

  /* ---------- Media helper: photo if available, else material texture ---------- */
  var texture = { gypsum: "tx-gypsum", carpentry: "tx-oak", painting: "tx-paint", tiling: "tx-tiles", other: "tx-plaster" };
  function media(file, cat, alt) {
    if (file) return '<img src="' + esc(file) + '" alt="' + esc(alt) + '" loading="lazy">';
    return '<span class="g-ph ' + (texture[cat] || "tx-plaster") + '" aria-hidden="true"></span>';
  }
  var arrow = '<svg class="card-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- Home hero photo slideshow ---------- */
  var imgs = (B.heroImages || []).filter(Boolean), hero = $(".hero");
  if (hero && imgs.length) {
    var box = $("#heroSlides"), i = 0, timer, dots;
    hero.classList.add("has-photos");
    box.innerHTML = imgs.map(function (src) { return '<div class="hero-slide" style="background-image:url(\'' + esc(src) + '\')"></div>'; }).join("");
    var slides = $$(".hero-slide", box);
    var go = function (n) {
      slides[i].classList.remove("on"); if (dots) dots[i].classList.remove("on");
      i = (n + slides.length) % slides.length;
      void slides[i].offsetWidth; slides[i].classList.add("on"); if (dots) dots[i].classList.add("on");
    };
    var restart = function () { clearInterval(timer); if (slides.length > 1) timer = setInterval(function () { go(i + 1); }, 6000); };
    if (imgs.length > 1) {
      var d = document.createElement("div"); d.className = "slide-dots";
      d.innerHTML = imgs.map(function (_, n) { return '<button aria-label="Show photo ' + (n + 1) + '"></button>'; }).join("");
      hero.appendChild(d); dots = $$("button", d);
      dots.forEach(function (b, n) { b.onclick = function () { go(n); restart(); }; });
    }
    slides[0].classList.add("on"); if (dots) dots[0].classList.add("on"); restart();
  }

  /* ---------- Featured service cards (link to their pages) ---------- */
  each("[data-featured-cards]", function (el) {
    var skip = el.dataset.exclude;
    el.innerHTML = S.featured.filter(function (f) { return f.id !== skip; }).map(function (f) {
      return '<a class="svc-card" href="' + esc(f.page) + '">' +
        '<span class="svc-card-media">' + media(f.image, f.id, f.title) + '</span>' +
        '<span class="svc-card-body"><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p>' +
        '<span class="svc-card-link">View ' + esc(f.title.split(" ")[0].toLowerCase()) + ' services ' + arrow + '</span></span></a>';
    }).join("");
  });

  /* ---------- Other services list ---------- */
  var icons = {
    tile: '<rect x="4" y="4" width="24" height="24" rx="1"/><path d="M16 4v24M4 16h24"/>',
    ac: '<rect x="3" y="7" width="26" height="10" rx="2"/><path d="M7 13h18M10 21c0 2-2 2-2 4M16 21c0 2-2 2-2 4M22 21c0 2-2 2-2 4"/>',
    plaster: '<path d="M6 22l12-12 4 4-12 12H6z"/><path d="M18 10l3-3 4 4-3 3"/><path d="M4 28h24"/>',
    bolt: '<path d="M18 3L7 18h8l-2 11 12-16h-8z"/>',
    pipe: '<path d="M4 10h10a4 4 0 0 1 4 4v14M4 6v8M18 28h-4M22 28h-4"/><path d="M24 6c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z"/>',
    gear: '<circle cx="16" cy="16" r="4"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.8 6.8l3.5 3.5M21.7 21.7l3.5 3.5M6.8 25.2l3.5-3.5M21.7 10.3l3.5-3.5"/>',
    wallpaper: '<path d="M5 4h16v24H5z"/><path d="M21 8h6v20H21"/><path d="M9 10h8M9 15h8M9 20h5"/>'
  };
  each("[data-services]", function (el) {
    el.innerHTML = S.services.map(function (s) {
      return '<li><svg viewBox="0 0 32 32" aria-hidden="true">' + (icons[s.icon] || icons.gear) + '</svg>' +
        '<div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>';
    }).join("");
  });

  /* ---------- Service detail page ---------- */
  var sp = $("[data-service-page]");
  if (sp) {
    var f = S.featured.filter(function (x) { return x.id === sp.dataset.servicePage; })[0];
    if (f) {
      var lede = $(".page-hero .lede"); if (lede) lede.textContent = f.intro || f.text;
      var hm = $("[data-service-media]");
      if (hm) hm.innerHTML = media(f.image, f.id, f.title) + '<span class="media-tag">' + esc(f.points[0]) + '</span>';
      each("[data-types]", function (el) {
        el.innerHTML = (f.types || []).map(function (t) { return '<article><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p></article>'; }).join("");
      });
      each("[data-points]", function (el) {
        var all = f.points.concat(["Free site visit and measurement", "Written quote before work starts", "Furniture and floors protected", "Site cleaned at handover"]);
        el.innerHTML = all.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
      });
      each("[data-faq]", function (el) {
        el.innerHTML = (f.faq || []).map(function (q) { return '<details><summary>' + esc(q.q) + '</summary><p>' + esc(q.a) + '</p></details>'; }).join("");
      });
    }
  }

  /* ---------- Areas, people, footer ---------- */
  each("[data-areas]", function (el) { el.innerHTML = S.areas.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join(""); });
  each("[data-people]", function (el) {
    el.innerHTML = S.contacts.map(function (c) {
      return '<li><div><strong>' + esc(c.name) + '</strong>' + (c.role ? '<span class="role">' + esc(c.role) + '</span>' : "") +
        '<a class="num" href="' + tel(c.phone) + '">' + esc(c.phone) + '</a></div>' +
        '<a class="wa-mini" target="_blank" rel="noopener" href="' + waLink(c.whatsapp, "Hello " + c.name + ", I would like a quote.") + '">WhatsApp</a></li>';
    }).join("");
  });
  var fs = $("#footerServices");
  if (fs) fs.innerHTML = S.featured.map(function (f) { return '<li><a href="' + esc(f.page) + '">' + esc(f.title) + "</a></li>"; }).join("") + '<li><a href="services.html">All services</a></li>';
  var sel = $("#serviceSelect");
  if (sel) sel.innerHTML = S.featured.concat(S.services).map(function (s) { return "<option>" + esc(s.title) + "</option>"; }).join("") + "<option>Other / not sure</option>";

  /* ---------- Gallery + filter + lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), at = 0, visible = [], lastFocus;
  each("[data-gallery]", function (gallery) {
    var fixedCat = gallery.dataset.category, limit = +gallery.dataset.limit || 0, current = "all";
    function render() {
      var items = S.gallery.filter(function (g) {
        var cat = fixedCat || current; return cat === "all" || g.category === cat;
      });
      if (limit) items = items.slice(0, limit);
      gallery._visible = items.filter(function (g) { return g.file; });
      if (!items.length) { gallery.innerHTML = '<p class="gallery-empty">Photos for this category are coming soon.</p>'; return; }
      gallery.innerHTML = items.map(function (g) {
        var idx = gallery._visible.indexOf(g);
        return '<button class="g-item' + (g.file ? "" : " is-placeholder") + '" ' + (g.file ? 'data-i="' + idx + '"' : 'tabindex="-1" aria-hidden="true"') + '>' +
          media(g.file, g.category, g.title) + '<span class="g-cap">' + esc(g.title) + '</span></button>';
      }).join("");
    }
    render();
    if (gallery.hasAttribute("data-filterable")) {
      each(".filter", function (b) {
        b.addEventListener("click", function () {
          each(".filter", function (x) { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
          b.classList.add("is-active"); b.setAttribute("aria-selected", "true");
          current = b.dataset.filter; render();
        });
      });
    }
    gallery.addEventListener("click", function (e) {
      var b = e.target.closest(".g-item[data-i]"); if (!b || !lb) return;
      visible = gallery._visible; lastFocus = b; show(+b.dataset.i);
      lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus();
    });
  });
  function show(n) { at = (n + visible.length) % visible.length; lbImg.src = visible[at].file; lbImg.alt = visible[at].title; lbCap.textContent = visible[at].title; }
  function close() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  if (lb) {
    $(".lb-close").onclick = close;
    $(".lb-prev").onclick = function () { show(at - 1); };
    $(".lb-next").onclick = function () { show(at + 1); };
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1);
    });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = $(".nav-toggle"), nav = $("#nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Close" : "Menu";
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = $(".site-header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    each(".reveal", function (el) { io.observe(el); });
  }

  /* ---------- Quote form -> WhatsApp ---------- */
  var form = $("#quote");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("#formError");
    if (!form.name.value.trim() || !form.phone.value.trim()) { err.hidden = false; (form.name.value.trim() ? form.phone : form.name).focus(); return; }
    err.hidden = true;
    var msg = "New quote request\n\nName: " + form.name.value + "\nPhone: " + form.phone.value +
      "\nService: " + form.service.value + (form.area.value ? "\nArea: " + form.area.value : "") +
      (form.msg.value ? "\n\nDetails: " + form.msg.value : "");
    window.open(waLink(B.mainWhatsapp, msg), "_blank", "noopener");
  });
})();
