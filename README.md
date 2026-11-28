# Cozy Home - Home Decorations E-commerce

A simple e-commerce website for home decorations, made with **HTML, CSS and JavaScript**.

## Pages
- **Home** (`index.html`): hero section, categories and featured products
- **Products** (`products.html`): all products with search, category filter and sorting
- **Cart** (`cart.html`): change quantity, remove items, see the total and check out
- **About** (`about.html`): information about the shop
- **Contact** (`contact.html`): contact form with JavaScript validation

## Features
- Products are stored in a JavaScript array (`js/data.js`) and shown on the page with JavaScript
- The shopping cart is saved in `localStorage`, so it is kept after a page refresh
- The cart counter in the menu updates on every page
- Responsive design for phones and tablets (CSS Grid, Flexbox, media queries)

## Project structure
```
├── index.html
├── products.html
├── cart.html
├── about.html
├── contact.html
├── css/
│   └── style.css
└── js/
    ├── data.js       (list of products)
    ├── main.js       (cart functions, used on every page)
    ├── products.js   (search, filter, sort)
    ├── cart.js       (cart page)
    └── contact.js    (form validation)
```

## How to run
Download the project and open `index.html` in your browser.
