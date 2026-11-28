// Show all products in the table
function showTable() {
  let html = "";
  for (let i = 0; i < products.length; i++) {
    html += `
      <tr>
        <td>${products[i].id}</td>
        <td>${products[i].icon}</td>
        <td>${products[i].name}</td>
        <td>${products[i].category}</td>
        <td>${products[i].price} €</td>
        <td><button onclick="deleteProduct(${i})">Delete</button></td>
      </tr>
    `;
  }
  document.getElementById("product-table").innerHTML = html;
  document.getElementById("product-count").innerHTML = products.length;
}

// Check the form and add a new product
function addProduct() {
  let name = document.getElementById("name").value;
  let category = document.getElementById("category").value;
  let price = document.getElementById("price").value;
  let icon = document.getElementById("icon").value;
  let error = document.getElementById("error");

  if (name == "" || category == "" || price == "") {
    error.innerHTML = "Please fill in name, category and price.";
    return false;
  }

  if (Number(price) <= 0) {
    error.innerHTML = "Price must be bigger than 0.";
    return false;
  }

  if (icon == "") {
    icon = "📦";
  }

  // The new id is the last id + 1
  let newId = 1;
  if (products.length > 0) {
    newId = products[products.length - 1].id + 1;
  }

  products.push({ id: newId, name: name, category: category, price: Number(price), icon: icon });
  saveProducts();
  showTable();

  error.innerHTML = "";
  document.getElementById("product-form").reset();
  return false; // stay on the page
}

// Delete a product
function deleteProduct(index) {
  products.splice(index, 1);
  saveProducts();
  showTable();
}

showTable();
