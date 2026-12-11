const customDropdown = document.getElementById("customDropdown");
const selected = customDropdown.querySelector(".selected");
const options = customDropdown.querySelector(".select-options");


selected.addEventListener("click", function () {
  if (options.style.display === "block") {
    options.style.display = "none";
  } 
  else {
    options.style.display = "block";
  }
});


const items = options.querySelectorAll("li");
for (let i = 0; i < items.length; i++) {
  items[i].addEventListener("click", function () {
    const value = items[i].getAttribute("data-value");
    selected.textContent = items[i].textContent;
    options.style.display = "none";
    renderProducts(value);
  });
}


window.addEventListener("click", function (e) {
  if (!customDropdown.contains(e.target)) {
    options.style.display = "none";
  }
});
