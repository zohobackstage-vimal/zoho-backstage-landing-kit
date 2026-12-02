/* Header behaviour for the Zoho Backstage landing-page kit. No dependencies.
   1. Zoho strip: hides trailing product links until "All Products" fits, so it never runs into search / language.
   2. Backstage menu: click-to-open dropdowns (hover also works on desktop via CSS), mobile burger, Esc / outside click closes.
   3. Backstage bar: transparent over the hero, white and fixed after scrolling.
   4. Footer: fills in the current year. */
(function(){
  "use strict";
  var $ = function(s, r){ return (r || document).querySelector(s); }, $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function fitZgh(){
    var nav = $(".zgh-nav"); if (!nav) return;
    var links = $$(".zgh-nav a:not(.zgh-all)");
    links.forEach(function(a){ a.classList.remove("fit-hide"); });
    for (var i = links.length - 1; i >= 0 && nav.scrollWidth > nav.clientWidth + 1; i--) links[i].classList.add("fit-hide");
  }
  fitZgh();
  window.addEventListener("resize", fitZgh);
  window.addEventListener("load", fitZgh);
  if (document.fonts){ document.fonts.ready.then(fitZgh); document.fonts.addEventListener("loadingdone", fitZgh); }
  if (window.ResizeObserver && $(".zgh .wrap")) new ResizeObserver(fitZgh).observe($(".zgh .wrap"));

  var nav = $("#pnav"), burger = $("#burger");
  function closeMenus(except){
    $$("#pnav .open").forEach(function(li){
      if (li !== except && !(except && li.contains(except))){
        li.classList.remove("open");
        var b = li.querySelector(":scope > button"); if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }
  if (nav){
    nav.addEventListener("click", function(e){
      var b = e.target.closest(".dd-t, .grp-t"); if (!b) return;
      var li = b.parentElement, was = li.classList.contains("open");
      closeMenus(li);
      li.classList.toggle("open", !was); b.setAttribute("aria-expanded", String(!was));
    });
  }
  document.addEventListener("click", function(e){
    if (!e.target.closest("#pnav") && !e.target.closest("#burger")) closeMenus();
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeMenus(); });
  if (burger && nav){
    burger.addEventListener("click", function(){
      var on = !nav.classList.contains("open");
      nav.classList.toggle("open", on); burger.setAttribute("aria-expanded", String(on));
    });
  }

  /* Backstage bar: transparent over the hero; once the page is scrolled it becomes a white bar fixed to the top that
     slides in (as on zoho.com). Shows after 320px going down and goes again below 180px going up, so it never flickers. */
  var bar = $("#topmain");
  if (bar){
    var stuck = false;
    var onScroll = function(){
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (!stuck && y > 320){ stuck = true; bar.classList.add("is-stuck"); }
      else if (stuck && y < 180){ stuck = false; bar.classList.remove("is-stuck"); }
    };
    window.addEventListener("scroll", onScroll, {passive:true});
    onScroll();
  }

  $$("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
