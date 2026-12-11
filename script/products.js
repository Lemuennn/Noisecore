const products = [
  { name: "Headphone Pro Max", category: "headphones", price: "$199", rating: "★★★★★", img: "../assets/headphonepro.jpg" },
  { name: "Sonic Earbuds", category: "earbuds", price: "$79", rating: "★★★★☆", img: "../assets/earbuds.jpg" },
  { name: "ThunderBass Speaker", category: "speakers", price: "$149", rating: "★★★★☆", img: "../assets/speaker.jpg" },
  { name: "NoiseBlocker 3", category: "headphones", price: "$129", rating: "★★★★☆", img: "../assets/noiseblocker.jpg" },
  { name: "Fusion Beats", category: "open-ear", price: "$99", rating: "★★★☆☆", img: "../assets/fusionbeat.jpg" }
];

const productGrid = document.getElementById("productGrid");

console.log("script product masuk");
function renderProducts(category) {
  productGrid.innerHTML = "";

  let filtered = [];
  if (category === "all") {
    filtered = products;
  } 
  else {
    for (let i = 0; i < products.length; i++) {
      if (products[i].category === category) {
        filtered.push(products[i]);
      }
    }
  }

  for (let i = 0; i < filtered.length; i++) {
    const product = filtered[i];
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="img-container">
        <img src="${product.img}" alt="${product.name}" class="card-img">
      </div>
      <strong>${product.name}</strong><br>
      ${product.rating}<br>
      ${product.price}
    `;
    productGrid.appendChild(card);
  }
}



window.onload = function () {
  renderProducts("all");
};