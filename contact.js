/* ==========================================================================
   Fera contact page: accessible form validation
   - Errors appear next to each field and are linked with aria-describedby
   - The first invalid field gets focus on submit
   - Order number field appears only for order questions
   - Live character counter on the message
   ========================================================================== */
(function () {
  "use strict";

  var form = document.querySelector("[data-contact-form]");
  if (!form) { return; }

  var topic = document.getElementById("c-topic");
  var orderField = document.querySelector("[data-order-field]");
  var message = document.getElementById("c-message");
  var counter = document.getElementById("c-message-count");
  var success = document.querySelector("[data-form-success]");

  var rules = {
    "c-name": function (input) {
      var v = input.value.trim();
      if (!v) { return "Please enter your name."; }
      if (v.length < 2) { return "Your name needs at least 2 characters."; }
      return "";
    },
    "c-email": function (input) {
      var v = input.value.trim();
      if (!v) { return "Please enter your email address."; }
      if (!window.FERA_EMAIL_PATTERN.test(v)) { return "Enter an email like name@example.com."; }
      return "";
    },
    "c-topic": function (input) {
      return input.value ? "" : "Please choose a topic.";
    },
    "c-order": function (input) {
      if (orderField.hidden || !input.value.trim()) { return ""; }
      return /^FR-\d{5}$/.test(input.value.trim()) ? "" : "Order numbers look like FR-12345.";
    },
    "c-message": function (input) {
      var v = input.value.trim();
      if (!v) { return "Please write a message."; }
      if (v.length < 20) { return "Your message needs at least 20 characters (" + v.length + " so far)."; }
      return "";
    },
    "c-consent": function (input) {
      return input.checked ? "" : "Please check this box so we can reply.";
    }
  };

  function validate(id) {
    var input = document.getElementById(id);
    var error = rules[id](input);
    var errorEl = document.getElementById(id + "-error");
    errorEl.textContent = error;
    if (error) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
    return !error;
  }

  /* Check a field when the user leaves it, and re-check as they fix it */
  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener("blur", function () {
      if (input.value || input.type === "checkbox") { validate(id); }
    });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") { validate(id); }
    });
    input.addEventListener("change", function () {
      if (input.getAttribute("aria-invalid") === "true") { validate(id); }
    });
  });

  topic.addEventListener("change", function () {
    orderField.hidden = topic.value !== "order";
  });

  message.addEventListener("input", function () {
    var len = message.value.length;
    counter.textContent = len + " of 500 characters" + (len < 20 ? " (minimum 20)" : "");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    success.hidden = true;
    var firstInvalid = null;
    Object.keys(rules).forEach(function (id) {
      if (!validate(id) && !firstInvalid) {
        firstInvalid = document.getElementById(id);
      }
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      if (input.type === "checkbox") { input.checked = false; } else { input.value = ""; }
    });
    orderField.hidden = true;
    counter.textContent = "0 of 500 characters (minimum 20)";
    success.hidden = false;
    success.focus();
  });
})();
