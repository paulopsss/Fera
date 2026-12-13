/* ==========================================================================
   Fera shop page: dynamic product grid
   - Builds product cards from js/data.js
   - Filters by animal, type and max price; sorts; updates the URL
   - Mobile "Filters" panel toggle
   ========================================================================== */
(function () {
  "use strict";

  var products = window.FERA_PRODUCTS || [];
  var grid = document.querySelector("[data-product-grid]");
  var form = document.getElementById("filters");
  var sortSelect = document.getElementById("sort");
  var countEl = document.getElementById("results-count");
  var emptyEl = document.querySelector("[data-empty]");
  var maxInput = document.getElementById("f-max");
  var maxOut = document.getElementById("f-max-out");
  var toggle = document.querySelector(".filter-toggle");

  if (!grid || !form) {
    return;
  }

  /* ---------- Build a card (DOM methods, no innerHTML from data) ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  }

  function buildCard(p) {
    var article = el("article", "product-card");
    var link = el("a", "product-card-link");
    link.href = "product.html?id=" + encodeURIComponent(p.id);

    var media = el("span", "product-card-media");
    var img = document.createElement("img");
    img.src = p.thumb;
    img.alt = p.name + ", front view";
    img.width = 400;
    img.height = 400;
    img.loading = "lazy";
    media.appendChild(img);
    if (p.isNew) {
      media.appendChild(el("span", "badge", "New"));
    }

    link.appendChild(media);
    link.appendChild(el("h2", "product-card-title", p.name));

    var meta = el("p", "product-card-meta");
    meta.appendChild(el("span", "", p.animalLabel + " · " + p.typeLabel));
    meta.appendChild(el("span", "price", window.formatPrice(p.price)));

    article.appendChild(link);
    article.appendChild(meta);
    return article;
  }

  /* ---------- Read filters ---------- */
  function checkedValues(name) {
    return Array.prototype.map.call(
      form.querySelectorAll("input[name='" + name + "']:checked"),
      function (input) { return input.value; }
    );
  }

  var sorters = {
    featured: function (a, b) { return a.order - b.order; },
    newest: function (a, b) { return (b.isNew - a.isNew) || (a.order - b.order); },
    "price-asc": function (a, b) { return a.price - b.price; },
    "price-desc": function (a, b) { return b.price - a.price; }
  };

  function render() {
    var animals = checkedValues("animal");
    var types = checkedValues("type");
    var max = Number(maxInput.value);
    maxOut.textContent = "$" + max;

    var results = products.filter(function (p) {
      return (!animals.length || animals.indexOf(p.animal) !== -1) &&
        (!types.length || types.indexOf(p.type) !== -1) &&
        p.price <= max;
    }).sort(sorters[sortSelect.value] || sorters.featured);

    grid.replaceChildren.apply(grid, results.map(buildCard));
    emptyEl.hidden = results.length > 0;
    countEl.textContent = "Showing " + results.length + (results.length === 1 ? " product" : " products");

    /* Keep the URL shareable, e.g. shop.html?animal=wolf&sort=price-asc */
    var params = new URLSearchParams();
    animals.forEach(function (a) { params.append("animal", a); });
    types.forEach(function (t) { params.append("type", t); });
    if (max < Number(maxInput.max)) { params.set("max", max); }
    if (sortSelect.value !== "featured") { params.set("sort", sortSelect.value); }
    var query = params.toString();
    history.replaceState(null, "", query ? "?" + query : location.pathname);
  }

  /* ---------- Start from the URL (links from the home page use ?animal=) ---------- */
  var start = new URLSearchParams(location.search);
  start.getAll("animal").concat(start.getAll("type")).forEach(function (value) {
    var box = form.querySelector("input[value='" + CSS.escape(value) + "']");
    if (box) { box.checked = true; }
  });
  if (start.get("max")) { maxInput.value = start.get("max"); }
  if (start.get("sort") && sorters[start.get("sort")]) { sortSelect.value = start.get("sort"); }

  form.addEventListener("change", render);
  maxInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);
  form.addEventListener("reset", function () {
    setTimeout(render, 0); /* wait for the browser to clear the inputs */
  });
  form.addEventListener("submit", function (event) { event.preventDefault(); });

  /* ---------- Mobile filter panel ---------- */
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    form.classList.toggle("is-open", open);
  });

  render();
})();
