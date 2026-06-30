console.log("ERP Settings Loaded");

document
.querySelectorAll("button")
.forEach(button=>{

button.addEventListener("click",()=>{

const action =
button.innerText;

alert(
action + " Successful"
);

});

});