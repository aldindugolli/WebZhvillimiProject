// All the products in the shop
let products = [
  { id: 1, name: "Ceramic Vase", category: "vases", price: 25, icon: "🏺" },
  { id: 2, name: "Candle Set", category: "candles", price: 18, icon: "🕯️" },
  { id: 3, name: "Plant Pot", category: "plants", price: 15, icon: "🪴" },
  { id: 4, name: "Wall Mirror", category: "wall", price: 60, icon: "🪞" },
  { id: 5, name: "Painting", category: "wall", price: 45, icon: "🖼️" },
  { id: 6, name: "Table Lamp", category: "lighting", price: 40, icon: "💡" },
  { id: 7, name: "Sofa Cushion", category: "textiles", price: 13, icon: "🛋️" },
  { id: 8, name: "Wall Clock", category: "wall", price: 30, icon: "🕰️" },
  { id: 9, name: "Flowers", category: "plants", price: 21, icon: "💐" },
  { id: 10, name: "Basket", category: "textiles", price: 20, icon: "🧺" },
  { id: 11, name: "Glass Vase", category: "vases", price: 17, icon: "🫙" },
  { id: 12, name: "String Lights", category: "lighting", price: 15, icon: "✨" }
];

// If the admin has changed the products, use the saved list
if (localStorage.getItem("products") != null) {
  products = JSON.parse(localStorage.getItem("products"));
}

// Save the products (used by the admin page)
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}
