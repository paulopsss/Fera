/* ==========================================================================
   Fera: shared scripts for every page
   - Mobile navigation menu
   - Cart storage (localStorage) and header cart count
   - Accordions
   - Footer newsletter form validation
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* ---------- Cart store ---------- */
  var CART_KEY = "fera-cart";
  var products = window.FERA_PRODUCTS || [];

  function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        return products[i];
      }
    }
    return null;
  }

  function readCart() {
    try {
      var data = JSON.parse(localStorage.getItem(CART_KEY));
      return Array.isArray(data) ? data : [];
    } catch (err) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (err) {
      /* Storage can be blocked (private mode); the cart just won't persist. */
    }
    updateCartCount(true);
    document.dispatchEvent(new CustomEvent("cart:change"));
  }

  function countItems() {
    return readCart().reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  }

  function updateCartCount(animate) {
    var count = countItems();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = count;
      if (animate) {
        el.classList.remove("bump");
        void el.offsetWidth; /* restart the CSS animation */
        el.classList.add("bump");
      }
    });
  }

  window.FeraCart = {
    findProduct: findProduct,
    items: readCart,
    count: countItems,
    add: function (id, size, qty) {
      var items = readCart();
      var key = id + "|" + size;
      var existing = items.find(function (item) {
        return item.key === key;
      });
      if (existing) {
        existing.qty = Math.min(existing.qty + qty, 10);
      } else {
        items.push({ key: key, id: id, size: size, qty: qty });
      }
      writeCart(items);
    },
    setQty: function (key, qty) {
      var items = readCart().map(function (item) {
        if (item.key === key) {
          item.qty = Math.max(1, Math.min(qty, 10));
        }
        return item;
      });
      writeCart(items);
    },
    remove: function (key) {
      writeCart(readCart().filter(function (item) {
        return item.key !== key;
      }));
    },
    clear: function () {
      writeCart([]);
    }
  };

  window.formatPrice = function (value) {
    return "$" + value.toFixed(2);
  };

  updateCartCount(false);

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("nav-list");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-open", open);
  }

  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-nav")) {
        setMenu(false);
      }
    });

    window.matchMedia("(min-width: 900px)").addEventListener("change", function () {
      setMenu(false);
    });
  }

  /* ---------- Accordions ---------- */
  document.querySelectorAll(".accordion-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  /* ---------- Newsletter form ---------- */
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  window.FERA_EMAIL_PATTERN = EMAIL_PATTERN;

  document.querySelectorAll("[data-newsletter]").forEach(function (form) {
    var input = form.querySelector("input[type='email']");
    var msg = form.querySelector(".form-msg");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = input.value.trim();
      if (!EMAIL_PATTERN.test(value)) {
        input.setAttribute("aria-invalid", "true");
        msg.classList.add("is-error");
        msg.textContent = value ? "That email doesn't look right. Check for typos." : "Enter your email to sign up.";
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");
      msg.classList.remove("is-error");
      msg.textContent = "You're in the pack! Watch your inbox for the next drop.";
      form.reset();
    });
  });

  /* ---------- Dark mode toggle ----------
     Flips data-theme on <html>. Every color on the site comes from CSS
     custom properties, and [data-theme="dark"] in styles.css overrides them. */
  var root = document.documentElement;
  var themeButtons = document.querySelectorAll("[data-theme-toggle]");

  function syncThemeButtons() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(dark));
    });
  }

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") !== "dark";
      if (dark) {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("fera-theme", dark ? "dark" : "light");
      } catch (err) {
        /* storage blocked: the theme still changes for this page */
      }
      /* restart the icon's spin-in keyframe animation */
      button.querySelectorAll("svg").forEach(function (icon) {
        icon.style.animation = "none";
        void icon.offsetWidth;
        icon.style.animation = "";
      });
      syncThemeButtons();
    });
  });

  syncThemeButtons();

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
