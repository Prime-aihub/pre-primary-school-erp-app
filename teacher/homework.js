console.log("Homework Management Loaded");

const form =
document.getElementById("homeworkForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const subject =
document.getElementById("subject").value;

const title =
document.getElementById("title").value;

alert(
`Homework Assigned Successfully

Subject: ${subject}
Title: ${title}

Students & Parents Notified`
);

form.reset();

});