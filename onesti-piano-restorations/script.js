(function () {
  var form = document.querySelector("[data-inquiry]");
  var status = document.querySelector("[data-form-status]");

  if (!form || !status) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = form.elements.namedItem("name");
    var phone = form.elements.namedItem("phone");

    if (!name.value.trim() || !phone.value.trim()) {
      status.hidden = false;
      status.textContent = "Please add a name and phone number. This demo does not send a message. Call 610-833-1657 for a real inquiry.";
      return;
    }

    status.hidden = false;
    status.textContent = "Thanks, " + name.value.trim() + ". This concept page does not send the request. Call 610-833-1657 to reach Ralph Joseph Onesti Piano Restorations.";
    form.reset();
  });
})();
