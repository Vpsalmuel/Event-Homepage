// export function createProduct(name, price) {
//   return { name, price };
// }

// product.js
export class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getInfo() {
    return `${this.name} - $${this.price}`;
  }
}
