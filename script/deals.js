const promotions = [
  "🔥 20% Off New Launches",
  "🚚 Free Shipping Worldwide",
  "🎁 Bundle & Save Deal",
  "🎉 Member-Exclusive Gifts",
  "🛍️ Flash Sale This Weekend"
];

const dealList = document.getElementById("dealList");
console.log("script deals masuk");
window.onload = () => {
  promotions.forEach(promo => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = promo;
    dealList.appendChild(card);
  });
};