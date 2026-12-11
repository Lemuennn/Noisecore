const topProducts = [
    {
      name: "🎧 Headphone Pro Max",
      img: "../assets/headphonepro.jpg",
      alt: "Headphone Pro Max"
    },
    {
      name: "🔊 ThunderBass Speaker",
      img: "../assets/speaker.jpg",
      alt: "ThunderBass Speaker"
    },
    {
      name: "🎶 Sonic Earbuds",
      img: "../assets/earbuds.jpg",
      alt: "Sonic Earbuds"
    },
    {
      name: "🎧 NoiseBlocker 3",
      img: "../assets/noiseblocker.jpg",
      alt: "NoiseBlocker 3"
    },
    {
      name: "🔊 Fusion Beats",
      img: "../assets/fusionbeat.jpg",
      alt: "Fusion Beats"
    }
  ];
console.log("script masuk");
  window.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("topProducts");

    topProducts.forEach(product => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.img}" alt="${product.alt}" class="card-img" />
        ${product.name}
      `;

      container.appendChild(card);
    });
  });