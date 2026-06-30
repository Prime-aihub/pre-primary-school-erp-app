console.log("Teacher Dashboard Loaded");

document
.querySelector(".save-btn")
.addEventListener("click",()=>{

alert(
"Attendance Saved Successfully.\n\nAbsent Parents Will Receive WhatsApp Notification."
);

});

document
.querySelectorAll(".card")
.forEach(card=>{

card.addEventListener("click",()=>{

const title =
card.querySelector("h3").innerText;

alert("Opening " + title);

});

});