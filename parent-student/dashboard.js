console.log("Dashboard Loaded");

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("click",()=>{

const title = card.querySelector("h3").innerText;

alert("Opening " + title);

});

});

document.querySelector(".ai-btn").addEventListener("click",()=>{

alert("AI Assistant");

});