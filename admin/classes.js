console.log("Class Management Loaded");

document
.getElementById("addClassBtn")
.addEventListener("click",()=>{

alert("Open Add Class Form");

});

document
.querySelectorAll(".view-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert(
"Class Details\n\nStudents\nTeacher\nTimetable\nSubjects"
);

});

});

document
.querySelectorAll(".edit-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Edit Class");

});

});