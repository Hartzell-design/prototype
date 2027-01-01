(function () {
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-mobile-nav]");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(nav.hidden);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  var form = document.querySelector("[data-inquiry]");
  var status = document.querySelector("[data-form-status]");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.elements.namedItem("name");
      var phone = form.elements.namedItem("phone");

      if (!name.value.trim() || !phone.value.trim()) {
        status.hidden = false;
        status.textContent = "Please add a name and phone number. This mockup does not send a message. Call 610-517-6635 to request an estimate.";
        return;
      }

      status.hidden = false;
      status.textContent = "Thanks, " + name.value.trim() + ". This prototype does not send the form. Call McCabe and Son Roofing at 610-517-6635 to request a free estimate.";
      form.reset();
      status.scrollIntoView({ block: "center", behavior: "instant" });
    });
  }
})();
