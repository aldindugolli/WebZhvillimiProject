// Show the products on the page
function showProducts() {
  let search = document.getElementById("search").value.toLowerCase();
  let category = document.getElementById("category").value;
  let html = "";

  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    let name = product.name.toLowerCase();

    if (name.includes(search) && (category == "all" || category == product.category)) {
      html += productCard(product);
    }
  }

  if (html == "") {
    html = "<p>No products found.</p>";
  }

  document.getElementById("product-list").innerHTML = html;
}

showProducts();
