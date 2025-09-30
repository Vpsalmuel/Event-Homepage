import { ProductService } from "./index.js";

const url = new URL(window.location.href);
const params = new URLSearchParams(url.search);

//console.log(params.get("productId"));
const productId = params.get("productId");

const productService = new ProductService();
const products = await productService.getProductById(productId);
console.log(products);
