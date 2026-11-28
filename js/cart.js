// Show the products that are in the cart
function showCart() {
  let cart = getCart();
  let html = "";
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    for (let j = 0; j < products.length; j++) {
      if (products[j].id == cart[i]) {
        let product = products[j];
        total += product.price;
        html += `
          <div class="cart-item">
            <span>${product.icon} ${product.name}</span>
            <span>${product.price} €</span>
            <button onclick="removeItem(${i})">Remove</button>
          </div>
        `;
      }
    }
  }

  if (cart.length == 0) {
    html = "<p>Your cart is empty.</p>";
  }

  document.getElementById("cart-items").innerHTML = html;
  document.getElementById("total").innerHTML = total;
}

// Remove one product from the cart
function removeItem(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  showCart();
}

// Buy everything in the cart
function checkout() {
  if (getCart().length == 0) {
    alert("Your cart is empty!");
    return;
  }
  saveCart([]);
  showCart();
  alert("Thank you for your order!");
}

showCart();
