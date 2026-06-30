console.log("Teacher Management Loaded");

document
.getElementById("addTeacherBtn")
.addEventListener("click",()=>{

alert("Open Add Teacher Form");

});

document
.querySelectorAll(".edit-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Edit Teacher");

});

});

document
.querySelectorAll(".delete-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

const confirmDelete =
confirm("Delete Teacher?");

if(confirmDelete){

alert("Teacher Deleted");

}

});

});