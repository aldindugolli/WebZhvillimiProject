// Code that is used on every page:
// - the shopping cart (saved in localStorage)
// - the cart counter in the menu
// - the mobile menu button

// Get the cart from localStorage (or an empty list if there is nothing saved)
function getCart() {
  var cart = localStorage.getItem("cart");
  if (cart == null) {
    return [];
  }
  return JSON.parse(cart);
}

// Save the cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add a product to the cart
function addToCart(productId) {
  var cart = getCart();
  var found = false;

  // If the product is already in the cart, increase the quantity
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == productId) {
      cart[i].quantity = cart[i].quantity + 1;
      found = true;
    }
  }

  // Otherwise add it as a new item
  if (found == false) {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  showMessage("Product added to cart!");
}

// Find a product by its id
function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
  return null;
}

// Show the total number of items next to "Cart" in the menu
function updateCartCount() {
  var cart = getCart();
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].quantity;
  }
  var counter = document.getElementById("cart-count");
  if (counter != null) {
    counter.textContent = total;
  }
}

// Show a small message at the bottom of the page for 2 seconds
function showMessage(text) {
  var box = document.getElementById("message");
  if (box == null) {
    return;
  }
  box.textContent = text;
  box.classList.add("show");
  setTimeout(function () {
    box.classList.remove("show");
  }, 2000);
}

// Create the HTML for one product card
function createProductCard(product) {
  return (
    '<div class="product-card">' +
      '<div class="product-icon">' + product.icon + "</div>" +
      "<h3>" + product.name + "</h3>" +
      '<p class="product-desc">' + product.description + "</p>" +
      '<p class="price">€' + product.price.toFixed(2) + "</p>" +
      '<button class="btn" onclick="addToCart(' + product.id + ')">Add to Cart</button>' +
    "</div>"
  );
}

// Open and close the menu on small screens
function toggleMenu() {
  var menu = document.getElementById("nav-links");
  menu.classList.toggle("open");
}

// When the page loads, update the cart counter
window.onload = function () {
  updateCartCount();
};
