// Code for the Cart page: show the cart, change quantity, remove items, checkout

function showCart() {
  var cart = getCart();
  var cartBox = document.getElementById("cart-items");
  var totalBox = document.getElementById("cart-total");

  if (cart.length == 0) {
    cartBox.innerHTML = '<p class="empty">Your cart is empty. <a href="products.html">Go shopping!</a></p>';
    totalBox.textContent = "€0.00";
    return;
  }

  var html = "";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var product = findProduct(cart[i].id);
    var quantity = cart[i].quantity;
    var subtotal = product.price * quantity;
    total = total + subtotal;

    html = html +
      '<div class="cart-item">' +
        '<span class="cart-icon">' + product.icon + "</span>" +
        '<span class="cart-name">' + product.name + "</span>" +
        '<div class="quantity">' +
          '<button onclick="changeQuantity(' + product.id + ', -1)">-</button>' +
          "<span>" + quantity + "</span>" +
          '<button onclick="changeQuantity(' + product.id + ', 1)">+</button>' +
        "</div>" +
        '<span class="cart-price">€' + subtotal.toFixed(2) + "</span>" +
        '<button class="remove" onclick="removeItem(' + product.id + ')">✕</button>' +
      "</div>";
  }

  cartBox.innerHTML = html;
  totalBox.textContent = "€" + total.toFixed(2);
}

// Add or remove 1 from the quantity
function changeQuantity(productId, change) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == productId) {
      cart[i].quantity = cart[i].quantity + change;
      if (cart[i].quantity <= 0) {
        cart.splice(i, 1); // remove the item if quantity is 0
      }
      break;
    }
  }
  saveCart(cart);
  showCart();
}

// Remove an item completely
function removeItem(productId) {
  var cart = getCart();
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id != productId) {
      newCart.push(cart[i]);
    }
  }
  saveCart(newCart);
  showCart();
}

// Fake checkout: empty the cart and show a thank you message
function checkout() {
  var cart = getCart();
  if (cart.length == 0) {
    showMessage("Your cart is empty!");
    return;
  }
  saveCart([]);
  showCart();
  showMessage("Thank you for your order!");
}

showCart();
