/* ==========================================================================
   Fera cart page: renders the cart from localStorage
   - Change quantity, remove items, live totals and free-shipping progress
   ========================================================================== */
(function () {
  "use strict";

  var FREE_SHIPPING = 75;
  var SHIPPING_COST = 6.95;

  var list = document.querySelector("[data-cart-list]");
  var empty = document.querySelector("[data-cart-empty]");
  var summary = document.querySelector("[data-cart-summary]");
  var status = document.querySelector("[data-cart-status]");
  var fmt = window.formatPrice;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text) { node.textContent = text; }
    return node;
  }

  function buildItem(item, product) {
    var li = el("li", "cart-item");

    var img = document.createElement("img");
    img.src = product.thumb;
    img.alt = "";
    img.width = 110;
    img.height = 110;
    li.appendChild(img);

    var info = el("div", "cart-item-info");
    var h3 = el("h3");
    var link = el("a", "", product.name);
    link.href = "product.html?id=" + encodeURIComponent(product.id);
    h3.appendChild(link);
    info.appendChild(h3);
    info.appendChild(el("p", "cart-item-meta", "Size " + item.size + " · " + fmt(product.price) + " each"));
    li.appendChild(info);

    var actions = el("div", "cart-item-actions");

    var qtyWrap = el("div", "qty");
    var minus = el("button", "qty-btn");
    minus.type = "button";
    minus.appendChild(el("span", "visually-hidden", "Decrease quantity of " + product.name));
    var minusIcon = el("span", "", "−");
    minusIcon.setAttribute("aria-hidden", "true");
    minus.appendChild(minusIcon);

    var input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.max = "10";
    input.value = item.qty;
    input.id = "qty-" + item.key.replace(/[^a-z0-9]/gi, "-");
    input.setAttribute("aria-label", "Quantity of " + product.name + ", size " + item.size);

    var plus = el("button", "qty-btn");
    plus.type = "button";
    plus.appendChild(el("span", "visually-hidden", "Increase quantity of " + product.name));
    var plusIcon = el("span", "", "+");
    plusIcon.setAttribute("aria-hidden", "true");
    plus.appendChild(plusIcon);

    qtyWrap.appendChild(minus);
    qtyWrap.appendChild(input);
    qtyWrap.appendChild(plus);

    minus.addEventListener("click", function () { change(item, item.qty - 1, input.id); });
    plus.addEventListener("click", function () { change(item, item.qty + 1, input.id); });
    input.addEventListener("change", function () {
      change(item, parseInt(input.value, 10) || 1, input.id);
    });

    actions.appendChild(qtyWrap);
    actions.appendChild(el("p", "cart-line-total price", fmt(product.price * item.qty)));

    var remove = el("button", "link-btn", "Remove");
    remove.type = "button";
    remove.setAttribute("aria-label", "Remove " + product.name + ", size " + item.size);
    remove.addEventListener("click", function () {
      window.FeraCart.remove(item.key);
      status.textContent = product.name + " removed from your cart.";
      render();
      var first = list.querySelector("a");
      (first || document.querySelector("[data-cart-empty] a")).focus();
    });
    actions.appendChild(remove);

    li.appendChild(actions);
    return li;
  }

  function change(item, qty, focusId) {
    if (qty < 1) { qty = 1; }
    window.FeraCart.setQty(item.key, qty);
    render();
    var input = document.getElementById(focusId);
    if (input) { input.focus(); }
  }

  function render() {
    var items = window.FeraCart.items().filter(function (item) {
      return window.FeraCart.findProduct(item.id);
    });
    var subtotal = 0;

    list.replaceChildren.apply(list, items.map(function (item) {
      var product = window.FeraCart.findProduct(item.id);
      subtotal += product.price * item.qty;
      return buildItem(item, product);
    }));

    var hasItems = items.length > 0;
    empty.hidden = hasItems;
    summary.hidden = !hasItems;

    var shipping = subtotal >= FREE_SHIPPING || !hasItems ? 0 : SHIPPING_COST;
    document.querySelector("[data-subtotal]").textContent = fmt(subtotal);
    document.querySelector("[data-shipping]").textContent = shipping ? fmt(shipping) : "Free";
    document.querySelector("[data-total]").textContent = fmt(subtotal + shipping);
    document.querySelector("[data-ship-note]").textContent = shipping
      ? "Add " + fmt(FREE_SHIPPING - subtotal) + " more for free shipping."
      : "You've unlocked free shipping.";
  }

  document.querySelector("[data-checkout]").addEventListener("click", function () {
    document.querySelector("[data-checkout-msg]").textContent =
      "Checkout is turned off: Fera is a student project and nothing is for sale.";
  });

  render();
})();
