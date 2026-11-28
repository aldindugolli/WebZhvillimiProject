// Get the cart from localStorage
function getCart() {
  let cart = localStorage.getItem("cart");
  if (cart == null) {
    return [];
  }
  return JSON.parse(cart);
}

// Save the cart in localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCartCount();
}

// Add a product to the cart
function addToCart(id) {
  let cart = getCart();
  cart.push(id);
  saveCart(cart);
  alert("Product added to cart!");
}

// Show how many products are in the cart
function showCartCount() {
  let cart = getCart();
  document.getElementById("cart-count").innerHTML = cart.length;
}

// Make the HTML for one product
function productCard(product) {
  return `
    <div class="card">
      <div class="icon">${product.icon}</div>
      <h3>${product.name}</h3>
      <p class="price">${product.price} €</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `;
}

showCartCount();
