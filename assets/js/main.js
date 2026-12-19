// School Sobaks Int'l College — site behaviour (no dependencies)
(function () {
  var WHATSAPP = "2348033760870"; // school WhatsApp number in international format

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Reveal-on-scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Enquiry forms open WhatsApp with the message pre-filled (no backend needed)
  document.querySelectorAll("form.enquiry").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var lines = ["Hello School Sobaks, I'd like to make an enquiry."];
      [["name", "Name"], ["phone", "Phone"], ["child", "Child's name"], ["level", "Class of interest"], ["topic", "Enquiry about"], ["message", "Message"]]
        .forEach(function (pair) {
          var v = (data.get(pair[0]) || "").toString().trim();
          if (v) lines.push(pair[1] + ": " + v);
        });
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  });
})();
