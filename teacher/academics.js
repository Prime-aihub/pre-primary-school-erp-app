console.log("Academic Management Loaded");

const academicForm =
document.getElementById("academicForm");

academicForm.addEventListener("submit",(e)=>{

e.preventDefault();

const student =
document.getElementById("student").value;

const subject =
document.getElementById("subject").value;

const marks =
document.getElementById("marks").value;

alert(
`Academic Record Saved

Student: ${student}
Subject: ${subject}
Marks: ${marks}%

Parent Dashboard Updated`
);

academicForm.reset();

});