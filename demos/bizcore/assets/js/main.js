// BizCore — main script (no dependencies)
(function () {
  "use strict";

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    item.querySelector(".faq-q").addEventListener("click", function () {
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Scroll reveal
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }

  // Animated counters (hero stats)
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1400, 1);
      el.textContent = Math.round(target * p).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { requestAnimationFrame(step); io2.disconnect(); }
        });
      });
      io2.observe(el);
    } else { el.textContent = target.toLocaleString() + suffix; }
  });

  // Contact form -> opens WhatsApp with prefilled message.
  // Replace WHATSAPP_NUMBER in index.html (data attribute) with your number.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var number = form.getAttribute("data-whatsapp") || "";
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var service = form.service.value;
      var message = form.message.value.trim();
      var text = "Hello, I am " + name + " (" + phone + "). I am interested in: " +
                 service + ". " + message;
      var note = document.getElementById("form-note");
      if (number && number.indexOf("X") === -1) {
        window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(text), "_blank");
        if (note) { note.textContent = "Opening WhatsApp with your message…"; note.className = "form-note ok"; }
      } else {
        if (note) {
          note.textContent = "Demo mode: set your WhatsApp number in index.html to receive enquiries. Your message: " + text;
          note.className = "form-note ok";
        }
      }
      form.reset();
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
