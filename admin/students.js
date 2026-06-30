console.log("Student Management Loaded");

document
.getElementById("addStudentBtn")
.addEventListener("click",()=>{

alert(
"Open Add Student Form"
);

});

document
.querySelectorAll(".edit-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Edit Student");

});

});

document
.querySelectorAll(".delete-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

const confirmDelete =
confirm("Delete Student?");

if(confirmDelete){

alert("Student Deleted");

}

});

});