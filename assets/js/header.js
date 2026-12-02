/* Behaviour for the header and footer of the Zoho Backstage landing-page kit. No dependencies.
   1. Zoho strip: hides trailing product links until "All Products" fits, so it never runs into search / language.
   2. Backstage menu: click-to-open dropdowns (hover also works on desktop via CSS), mobile burger, Esc / outside click closes.
   3. Backstage bar: transparent over the hero, white and fixed after scrolling.
   4. Footer: fills in the current year. */
(function(){
  "use strict";
  var $ = function(s, r){ return (r || document).querySelector(s); }, $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  
  /* ---- Header (Zoho's own markup + CSS; this is only the behaviour) ---- */
  var gh = $(".zw-global-header"), ph = $("#zw-product-header"), sticky = $(".product-header-top");

  /* Desktop dropdowns: open on hover (with a short delay when the pointer leaves), click or Enter; Zoho's CSS shows whatever has the class "active". */
  function setActive(li, on){
    li.classList.toggle("active", on);
    var t = li.querySelector(":scope > .dropdown-toggle"); if (t) t.setAttribute("aria-expanded", String(on));
    var sd = li.querySelector(":scope > .sub-dropdown");
    if (sd){ sd.classList.toggle("active", on); if (on) sd.style.minHeight = li.parentElement.offsetHeight + "px"; }
  }
  function closeAll(except){
    $$(".product-nav-links li.active").forEach(function(li){ if (li !== except && !(except && li.contains(except))) setActive(li, false); });
  }
  $$(".product-nav-links li.dropdown, .product-nav-links li.sub-level").forEach(function(li){
    var timer, top = li.classList.contains("dropdown");
    li.addEventListener("mouseenter", function(){
      if (window.innerWidth <= 767) return;
      clearTimeout(timer);
      if (top) closeAll(li); else $$("li.sub-level.active", li.parentElement).forEach(function(s){ if (s !== li) setActive(s, false); });
      setActive(li, true);
    });
    li.addEventListener("mouseleave", function(){
      if (window.innerWidth <= 767) return;
      timer = setTimeout(function(){ setActive(li, false); $$("li.active", li).forEach(function(s){ setActive(s, false); }); }, 150);
    });
    var t = li.querySelector(":scope > .dropdown-toggle");
    if (t){
      var toggle = function(e){
        if (window.innerWidth <= 767) return;
        e.stopPropagation(); var on = !li.classList.contains("active"); closeAll(li); setActive(li, on);
      };
      t.addEventListener("click", toggle);
      t.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); toggle(e); } });
    }
  });
  /* Every flyout of one menu is as wide as the widest of them (Zoho does the same) */
  function sizeSubs(){
    $$(".product-nav-links .dropdown-menu").forEach(function(menu){
      var subs = $$(":scope > li > .sub-dropdown", menu); if (!subs.length) return;
      subs.forEach(function(s){ s.style.width = ""; });
      var w = 0; subs.forEach(function(s){ w = Math.max(w, s.getBoundingClientRect().width); });
      subs.forEach(function(s){ s.style.width = (w - 1) + "px"; });
    });
  }
  sizeSubs(); window.addEventListener("load", sizeSubs); if (document.fonts) document.fonts.ready.then(sizeSubs);
  document.addEventListener("click", function(e){ if (!e.target.closest(".product-nav-links")) closeAll(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeAll(); });

  /* Sticky bar: after 320px of scrolling the white .product-header-top slides down from the top; it goes again below 180px, so it never flickers. */
  if (sticky){
    var shown = false, onScroll = function(){
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (!shown && y > 320){ shown = true; sticky.style.display = "flex"; requestAnimationFrame(function(){ sticky.style.transform = "translateY(0)"; }); }
      else if (shown && y < 180){ shown = false; sticky.style.transform = "translateY(-100px)"; setTimeout(function(){ if (!shown) sticky.style.display = "none"; }, 300); }
    };
    sticky.style.transition = "transform .3s ease";
    window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  }

  /* "All Products": zoho.com opens a large product menu here; the kit sends visitors to the same list on zoho.com */
  var allp = $(".zwc-all-product");
  if (allp){
    var goAll = function(){ window.location = "https://www.zoho.com/all-products.html"; };
    allp.addEventListener("click", goAll);
    allp.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); goAll(); } });
  }

  /* Zoho strip: language list and search box */
  var loc = $(".zgh-localization"), locBtn = $(".zgh-localSelect");
  if (loc && locBtn){
    var setLoc = function(on){ loc.classList.toggle("active", on); locBtn.setAttribute("aria-expanded", String(on)); };
    loc.addEventListener("mouseenter", function(){ setLoc(true); }); loc.addEventListener("mouseleave", function(){ setLoc(false); });
    locBtn.addEventListener("click", function(e){ e.stopPropagation(); setLoc(!loc.classList.contains("active")); });
    document.addEventListener("click", function(){ setLoc(false); });
  }
  var sbox = $(".zgh-search"), sicon = $(".zgh-search-icon");
  if (sbox && sicon){
    sicon.addEventListener("click", function(e){ e.stopPropagation(); sbox.classList.toggle("active"); var f = $(".zgh-search-field"); if (sbox.classList.contains("active") && f) f.focus(); });
    $(".zgh-search-overlay").addEventListener("click", function(){ sbox.classList.remove("active"); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") sbox.classList.remove("active"); });
  }
  [["#zgh-search-action", ".zgh-search-field"], ["#zmobile-menu-searchaction", ".zmobile-menu-searchinput"]].forEach(function(p){
    var f = $(p[0]); if (!f) return;
    f.addEventListener("submit", function(e){
      e.preventDefault(); var q = $(p[1], f).value.trim();
      if (q) window.location = "https://www.zoho.com/search-results.html?query=" + encodeURIComponent(q);
    });
  });

  /* Phones: bottom bar button opens the menu panel (as on zoho.com) */
  var mm = $(".zmobile-menu-new"), mIcon = $(".mobile-menu-icon1"), mInner = $(".zmobile-menu-new-inner"), mHam = $(".zhamburger");
  if (mm && mIcon){
    var setMenu = function(on){
      mIcon.classList.toggle("active", on); mHam.classList.toggle("active", on);
      if (on){ mm.style.display = "block"; requestAnimationFrame(function(){ mm.classList.add("zbg"); mInner.classList.add("zshow"); }); }
      else { mm.classList.remove("zbg"); mInner.classList.remove("zshow"); setTimeout(function(){ if (!mIcon.classList.contains("active")) mm.style.display = "none"; }, 300); }
    };
    mIcon.addEventListener("click", function(){ setMenu(!mIcon.classList.contains("active")); });
    mm.addEventListener("click", function(e){ if (e.target === mm) setMenu(false); });
    $$(".zmobile-menu-new .dropdown-toggle").forEach(function(t){
      t.addEventListener("click", function(){
        var ul = t.nextElementSibling; if (!ul) return;
        var on = ul.style.display !== "block"; ul.style.display = on ? "block" : "none"; t.parentElement.classList.toggle("open", on); t.setAttribute("aria-expanded", String(on));
      });
    });
    window.addEventListener("resize", function(){ if (window.innerWidth > 767) setMenu(false); });
  }

  /* Pages whose first section is light: <body data-header="light"> gives the bar dark text and the colour logo from the start */
  if (ph && document.body.getAttribute("data-header") === "light"){
    ph.classList.remove("zwph-white");
    var li = $(".product-icon", ph), colour = $(".product-header-top .product-icon");
    if (li && colour) li.src = colour.getAttribute("src");
  }


  /* Footer: language box opens on hover or click (as on zoho.com); the search sends the visitor to Zoho's search page;
     on phones the search placeholder shortens, as on the live site. */
  var lang = $(".zlang-container");
  if (lang){
    var inner = $(".zlang-container-inner", lang), btn = $(".zlang-text", lang);
    var show = function(on){ inner.style.display = on ? "block" : "none"; if (btn) btn.setAttribute("aria-expanded", String(on)); };
    lang.addEventListener("mouseover", function(){ show(true); });
    lang.addEventListener("mouseout", function(){ show(false); });
    lang.addEventListener("click", function(){ show(true); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") show(false); });
  }
  /* Footer link groups are an accordion on phones (<= 767px), exactly as on zoho.com */
  $$(".zwf-new-footer .product-links h3").forEach(function(h){
    h.addEventListener("click", function(){
      if (window.innerWidth > 767) return;
      var ul = h.nextElementSibling, open = !h.classList.contains("active");
      h.classList.toggle("active", open);
      if (ul) ul.style.display = open ? "block" : "none";
    });
  });
  window.addEventListener("resize", function(){
    if (window.innerWidth > 767) $$(".zwf-new-footer .product-links h3").forEach(function(h){ h.classList.remove("active"); if (h.nextElementSibling) h.nextElementSibling.style.display = ""; });
  });
  var fsearch = $("#footer-search-action");
  if (fsearch){
    var input = $(".footer-search-input", fsearch);
    var setPlaceholder = function(){ input.setAttribute("placeholder", window.innerWidth <= 767 ? "Search zoho.com" : "Search for product overviews, FAQs, and more..."); };
    setPlaceholder(); window.addEventListener("resize", setPlaceholder);
    fsearch.addEventListener("submit", function(e){
      e.preventDefault();
      var q = input.value.trim();
      if (q) window.location = "https://www.zoho.com/search-results.html?query=" + encodeURIComponent(q);
    });
  }

  $$("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
