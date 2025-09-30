// import { createProduct } from "./product.js";
// import { addToCart } from "./cart.js";
// import { checkout } from "./payment.js";

// const cart = [];
// const product = createProduct("Shoes", 50);
// addToCart(cart, product);
// checkout(cart);

// main.js
import { Product } from "./product.js";
import { Cart } from "./cart.js";
import { Payment } from "./payment.js";

// Create products
const shoes = new Product("Running Shoes", 79.99);
const shirt = new Product("T-Shirt", 19.99);

// Create a cart and add products
const cart = new Cart();
cart.addProduct(shoes);
cart.addProduct(shirt);

console.log("🛒 Cart Contents:");
console.log(cart.listItems());

// Process payment
const total = cart.getTotal();
console.log(`💰 Total: $${total}`);

const payment = new Payment();
payment.process(total);
