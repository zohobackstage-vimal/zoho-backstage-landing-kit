/* Interactions for the Zoho Backstage marketing-page layouts. No dependencies.
   - FAQ accordion (.zw-faq)
   - Feature-page dot indicator that follows the sticky cards (.zw-dots)
   - Features-hub sidebar: highlights the category you are reading and slides the blue indicator (.zw-af-nav) */
(function(){
  "use strict";
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $$(".zw-q").forEach(function(btn){
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", function(){
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  });

  /* Lead form (.zw-form[data-lead]). With action="#" (or empty) it is a prototype: validate, show a thank-you, send nothing.
     With a real action URL the browser posts the form as usual. */
  $$(".zw-form[data-lead]").forEach(function(form){
    form.addEventListener("submit", function(e){
      var action = (form.getAttribute("action") || "").trim();
      if (action && action !== "#") return;
      e.preventDefault();
      var nameField = form.querySelector('[name="name"]');
      var first = nameField ? nameField.value.trim().split(/\s+/)[0] : "";
      var box = document.createElement("div");
      box.className = "zw-form-done";
      box.setAttribute("role", "status");
      box.innerHTML = '<div class="tick" aria-hidden="true">&check;</div><h2></h2><p>Our team will be in touch shortly.</p><p class="proto">Prototype form: nothing was sent.</p>';
      box.querySelector("h2").textContent = first ? "Thanks, " + first + "." : "Thanks.";
      form.replaceWith(box);
    });
  });

  /* Pricing page: plan type (Subscription / Pay per event) and Monthly / Yearly switch. Prices live in data-* attributes
     on each <b data-monthly data-yearly data-event> so authors only edit the numbers in the HTML. */
  var pricing = document.querySelector("[data-pricing]");
  if (pricing){
    var state = {model:"subscription", yearly:true};
    var bill = pricing.querySelector(".zw-bill");
    var sw = pricing.querySelector(".zw-switch");
    var paint = function(){
      $$("[data-yearly]", pricing).forEach(function(el){
        el.textContent = state.model === "event" ? el.getAttribute("data-event") : (state.yearly ? el.getAttribute("data-yearly") : el.getAttribute("data-monthly"));
      });
      $$("[data-detail]", pricing).forEach(function(el){
        el.textContent = el.getAttribute("data-free") ? "" : (state.model === "event" ? "/event" : (state.yearly ? "/month billed annually" : "/month billed monthly"));
      });
      if (bill) bill.hidden = state.model === "event";
      if (sw) sw.setAttribute("aria-checked", String(state.yearly));
      $$(".zw-bill [data-side]", pricing).forEach(function(el){ el.classList.toggle("on", (el.getAttribute("data-side") === "yearly") === state.yearly); });
    };
    $$(".zw-seg button", pricing).forEach(function(btn){
      btn.addEventListener("click", function(){
        state.model = btn.getAttribute("data-model");
        $$(".zw-seg button", pricing).forEach(function(b){ b.setAttribute("aria-pressed", String(b === btn)); });
        paint();
      });
    });
    if (sw) sw.addEventListener("click", function(){ state.yearly = !state.yearly; paint(); });
    paint();
  }

  var dots = $$(".zw-dots a");
  if (dots.length && "IntersectionObserver" in window){
    var items = $$(".zw-stack-item[id]");
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ dots.forEach(function(d){ d.setAttribute("aria-current", String(d.getAttribute("href") === "#" + e.target.id)); }); }
      });
    }, {rootMargin:"-40% 0px -50% 0px"});
    items.forEach(function(i){ io.observe(i); });
  }

  var nav = $$(".zw-af-nav a");
  if (nav.length){
    var ind = document.querySelector(".zw-af-ind");
    var secs = nav.map(function(a){ return document.getElementById(a.getAttribute("href").slice(1)); });
    function setActive(i){
      nav.forEach(function(a, j){ a.setAttribute("aria-current", String(i === j)); });
      if (ind && i >= 0) ind.style.transform = "translateY(" + (nav[i].offsetTop) + "px)";
    }
    function onScroll(){
      var y = window.scrollY + window.innerHeight * 0.35, cur = 0;
      secs.forEach(function(s, i){ if (s && s.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
      setActive(cur);
    }
    window.addEventListener("scroll", onScroll, {passive:true});
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* Phone call to action (.zw-sticky-cta): on phones Zoho already shows a fixed bottom bar (menu button + "Sign Up").
     This block gives that bar the page's primary action: its label and link replace the default Sign Up. */
  var cta = document.querySelector(".zw-sticky-cta:not(.static) a");
  var bar = document.querySelector(".z-bottom-cta-menu a.loggedout");
  if (cta && bar){
    bar.setAttribute("href", cta.getAttribute("href"));
    var label = bar.querySelector("span"); (label || bar).textContent = cta.textContent.trim();
  }
})();
