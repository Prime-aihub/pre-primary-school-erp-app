console.log("Admin Dashboard Loaded");

document
.querySelectorAll(".module-card")
.forEach(card=>{

card.addEventListener("click",()=>{

const module =
card.querySelector("h3").innerText;

alert(
"Opening " + module
);

});

});