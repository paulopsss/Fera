/* ==========================================================================
   Fera product page
   - Loads the product named in ?id= from js/data.js
   - Photo gallery with thumbnails (Swiper, external library)
   - Size and quantity picker with validation; adds to the cart
   ========================================================================== */
(function () {
  "use strict";

  var products = window.FERA_PRODUCTS || [];
  var id = new URLSearchParams(location.search).get("id");
  var product = window.FeraCart.findProduct(id) || products[0];
  var alts = ["front view", "front view on color background", "close-up of the print"];

  function $(selector) {
    return document.querySelector(selector);
  }

  /* ---------- Fill in the product details ---------- */
  function fillDetails(p) {
    document.title = p.name + " | Fera";
    $("[data-product-name]").textContent = p.name;
    $("[data-product-animal]").textContent = p.animalLabel + " collection";
    $("[data-product-price]").textContent = window.formatPrice(p.price);
    $("[data-product-desc]").textContent = p.description;
    $("[data-crumb-name]").textContent = p.name;
    var crumb = $("[data-crumb-animal]");
    crumb.textContent = p.animalLabel;
    crumb.href = "shop.html?animal=" + p.animal;

    var main = $("[data-gallery-main]");
    var thumbs = $("[data-gallery-thumbs]");
    main.replaceChildren();
    thumbs.replaceChildren();
    p.images.forEach(function (src, i) {
      var slide = document.createElement("div");
      slide.className = "swiper-slide";
      var img = document.createElement("img");
      img.src = src;
      img.alt = p.name + ", " + alts[i];
      img.width = 800;
      img.height = 800;
      slide.appendChild(img);
      main.appendChild(slide);

      var thumb = slide.cloneNode(true);
      thumb.querySelector("img").alt = "";
      thumbs.appendChild(thumb);
    });

    /* Related: other pieces from the same animal */
    var related = $("[data-related]");
    var template = related.querySelector(".product-card");
    var picks = products.filter(function (other) {
      return other.animal === p.animal && other.id !== p.id;
    });
    related.replaceChildren.apply(related, picks.map(function (other) {
      var card = template.cloneNode(true);
      card.querySelector("a").href = "product.html?id=" + encodeURIComponent(other.id);
      var img = card.querySelector("img");
      img.src = other.thumb;
      img.alt = other.name + ", front view";
      card.querySelector(".product-card-title").textContent = other.name;
      var badge = card.querySelector(".badge");
      if (other.isNew && !badge) {
        badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "New";
        card.querySelector(".product-card-media").appendChild(badge);
      } else if (!other.isNew && badge) {
        badge.remove();
      }
      var meta = card.querySelectorAll(".product-card-meta span");
      meta[0].textContent = other.animalLabel + " · " + other.typeLabel;
      meta[1].textContent = window.formatPrice(other.price);
      return card;
    }));
  }

  if (product.id !== products[0].id) {
    fillDetails(product);
  }

  /* ---------- Gallery ---------- */
  if (window.Swiper) {
    var thumbSwiper = new Swiper(".gallery-thumbs", {
      slidesPerView: 3,
      a11y: { enabled: false },
      spaceBetween: 12,
      watchSlidesProgress: true
    });
    new Swiper(".gallery-main", {
      spaceBetween: 0,
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: { prevEl: ".gallery-prev", nextEl: ".gallery-next" },
      pagination: { el: ".gallery-pagination", clickable: true },
      thumbs: { swiper: thumbSwiper },
      a11y: { enabled: true, slideLabelMessage: "Photo {{index}} of {{slidesLength}}" }
    });
  }

  /* ---------- Quantity stepper ---------- */
  var qty = document.getElementById("qty");
  function clampQty() {
    var value = parseInt(qty.value, 10);
    if (isNaN(value) || value < 1) { value = 1; }
    if (value > 10) { value = 10; }
    qty.value = value;
    return value;
  }
  document.querySelectorAll("[data-qty-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      qty.value = clampQty() + Number(btn.getAttribute("data-qty-step"));
      clampQty();
    });
  });
  qty.addEventListener("change", clampQty);

  /* ---------- Add to cart ---------- */
  var form = $("[data-add-form]");
  var sizeError = $("[data-size-error]");
  var msg = $("[data-add-msg]");

  form.addEventListener("change", function (event) {
    if (event.target.name === "size") {
      sizeError.textContent = "";
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var size = form.querySelector("input[name='size']:checked");
    if (!size) {
      sizeError.textContent = "Please choose a size.";
      msg.textContent = "";
      form.querySelector("input[name='size']").focus();
      return;
    }
    var count = clampQty();
    window.FeraCart.add(product.id, size.value, count);
    msg.textContent = "Added " + count + " × " + product.name + " (size " + size.value + ") to your cart.";
  });
})();
