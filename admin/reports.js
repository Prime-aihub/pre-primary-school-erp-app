console.log("Reports Loaded");

document
.querySelectorAll(".report-card button")
.forEach(button=>{

button.addEventListener("click",()=>{

const report =
button.parentElement
.querySelector("h3")
.innerText;

alert(
`${report} Opening...`
);

});

});