console.log("Homework Page Loaded");

// Future Features

// Homework Submission
// Homework Attachments
// Teacher Comments
// Push Notifications
// AI Homework Helper

document.querySelectorAll(".homework-card")
.forEach(card=>{

card.addEventListener("click",()=>{

const subject =
card.querySelector("h3").innerText;

alert(subject + " Homework Opened");

});

});