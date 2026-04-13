/* BANNER CLOSE */
const closeBtn = document.getElementById("x");
const banner = document.getElementById("banner");

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    banner.style.display = "none";
  });
}

/*ADD TO CART */
const addToCartButtons = document.querySelectorAll("#slider .card button");
const cartCount = document.querySelector("header .icons div p");

let count = parseInt(cartCount.innerText);

addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    count++;
    cartCount.innerText = count;
    alert("Item added to cart 🛒");
  });
});

/*WISHLIST (HEART TOGGLE)*/
const hearts = document.querySelectorAll(".circle i");

hearts.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("fa-regular");
    heart.classList.toggle("fa-solid");
    heart.style.color = heart.classList.contains("fa-solid") ? "red" : "black";
    
  });
});

