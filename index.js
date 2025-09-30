class Product {
  constructor({ id, title, price, description, image }) {
    this.id = id;
    this.title = title;
    this.price = price;

    this.description = description;
    this.image = image;
  }
}

export class ProductService {
  #handlePromise = async ({ url = "", method = "GET", body = null }) => {
    const response = await fetch(`https://fakestoreapi.com/products/${url}`, {
      method,
      body: body ? JSON.stringify(body) : null,
    });
    return await response.json();
  };
  getProductById = async (id) => {
    const response = await this.#handlePromise({ url: id });
    return response;
  };
  getProducts = async () => {
    const response = await this.#handlePromise({});
    return response;
  };
  addProduct = async () => {
    const product = {
      title: "new product",
      price: 13.5,
      description: "lorem ipsum set",
      image: "https://i.pravatar.cc",
      category: "electronic",
    };
    const response = await this.#handlePromise({
      method: "POST",
      body: product,
    });
    console.log(response);
  };
  deleteProduct = () => {};
}
const productService = new ProductService();
const products = await productService.getProducts();
//console.log(products);

const productContainer = document.getElementById("event-container");

function createProductCard(product) {
  const card = document.createElement("div");
  card.className =
    "bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-xl transition transform duration-300";

  const imageContainer = document.createElement("img");
  imageContainer.setAttribute("src", product.image);
  imageContainer.alt = product.title;
  imageContainer.className = "w-full h-56 object-cover";

  const cardBody = document.createElement("div");
  cardBody.className = "p-6";

  const title = document.createElement("h3");
  title.className = "font-bold text-lg mb-2";
  title.textContent = product.title;

  const price = document.createElement("p");
  price.className = "text-sm text-gray-600 mb-2";
  price.textContent = `$${product.price}`;

  const mainContent = document.createElement("p");
  mainContent.className = "text-gray-600 mb-4";
  mainContent.textContent = product.description;

  const detailsLink = document.createElement("a");
  detailsLink.href = `/event.html?productId=${product.id}`;
  // detailsLink.h("click", () => {
  //   window.location.href = `/event.html?productId=${product.id}`;
  // });

  detailsLink.className =
    "inline-block my-4 text-purple-700 hover:underline font-medium";
  detailsLink.textContent = "View details →";

  card.appendChild(imageContainer);
  card.appendChild(cardBody);
  cardBody.appendChild(title);
  cardBody.appendChild(price);
  cardBody.appendChild(mainContent);
  cardBody.appendChild(detailsLink);
  productContainer.appendChild(card);
}
products.slice(0, 6).forEach((product) => createProductCard(product));
// console.log(document);

// productService.addProduct();
