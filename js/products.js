// Code for the Products page: show products, search, filter and sort

function showProducts() {
  var searchText = document.getElementById("search").value.toLowerCase();
  var category = document.getElementById("category").value;
  var sort = document.getElementById("sort").value;

  // 1. Filter the products
  var result = [];
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var matchesSearch = p.name.toLowerCase().includes(searchText);
    var matchesCategory = category == "all" || p.category == category;

    if (matchesSearch && matchesCategory) {
      result.push(p);
    }
  }

  // 2. Sort the products
  if (sort == "low") {
    result.sort(function (a, b) { return a.price - b.price; });
  } else if (sort == "high") {
    result.sort(function (a, b) { return b.price - a.price; });
  } else if (sort == "name") {
    result.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  // 3. Show them on the page
  var list = document.getElementById("product-list");
  if (result.length == 0) {
    list.innerHTML = '<p class="empty">No products found.</p>';
    return;
  }

  var html = "";
  for (var j = 0; j < result.length; j++) {
    html = html + createProductCard(result[j]);
  }
  list.innerHTML = html;
}

// Run again every time the user types or changes a filter
document.getElementById("search").addEventListener("input", showProducts);
document.getElementById("category").addEventListener("change", showProducts);
document.getElementById("sort").addEventListener("change", showProducts);

// Show all products when the page opens
showProducts();
