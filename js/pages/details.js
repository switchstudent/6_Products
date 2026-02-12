import { products } from "../data/products.js";
function getHash() {
  const hash = window.location.hash.replace("#", "");
  return Number(hash);
}
function ErrorBanner() {
  return `<hgroup>
    <h2>Product Id Not Found</h2>
    <p>Look again,this product id is not present in the db.Go to home.</p>
    </hgroup>`;
}
function featuresList(feature) {
  return `<li>${feature}</li>`;
}
function ProductDetails(details) {
  return `<article> 
    <hgroup>
       <h1>${details.name}</h1>
       <p>${details.category}</p>
    </hgroup>
    <p>${details.details}</p>
    <footer>
    <h3>Features</h3>
    <p>${details.features.map(featuresList).join("")}</p>
    <a href="/">Back</a>
    </footer>
    </article>`;
}
export default function render() {
  const productId = getHash();

  function isProductWithId(product) {
    return product.id === productId;
  }
  const product = products.find(isProductWithId);
  if (!product) {
    document.getElementById("app").innerHTML = ErrorBanner();
    return;
  }
  const productDetails = ProductDetails(product);
  document.getElementById("app").innerHTML = productDetails;
}
