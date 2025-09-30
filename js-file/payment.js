// export function checkout(cart) {
//   console.log("Processing payment for", cart.length, "items");
// }

// payment.js
export class Payment {
  process(amount) {
    console.log(`Processing payment of $${amount}...`);
    console.log("✅ Payment successful!");
  }
}
