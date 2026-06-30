console.log("Marketplace Loaded");

let cart = 0;

const buttons =
document.querySelectorAll("button");

const cartCount =
document.getElementById("cartCount");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

cart++;

cartCount.innerText =
cart + " Items";

alert("Product Added To Cart");

});

});