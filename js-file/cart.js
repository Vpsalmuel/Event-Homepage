// export function addToCart(cart, product) {
//   cart.push(product);
// }
// cart.js
export class Cart {
  constructor() {
    this.items = [];
  }

  addProduct(product) {
    this.items.push(product);
    console.log(`${product.name} added to cart.`);
  }

  removeProduct(productName) {
    this.items = this.items.filter((item) => item.name !== productName);
    console.log(`${productName} removed from cart.`);
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  listItems() {
    return this.items.map((item) => item.getInfo()).join("\n");
  }
}
console.log("Show started!");
