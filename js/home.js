// Show the first 4 products on the home page
let html = "";
for (let i = 0; i < 4 && i < products.length; i++) {
  html += productCard(products[i]);
}
document.getElementById("featured").innerHTML = html;
