document
.getElementById("loginForm")
.addEventListener("submit",function(e){

e.preventDefault();

const role =
document.getElementById("role").value;

if(role==="admin"){
window.location.href=
"pages/admin/dashboard.html";
}

else if(role==="teacher"){
window.location.href=
"pages/teacher/dashboard.html";
}

else if(role==="parent"){
window.location.href=
"pages/parent-student/dashboard.html";
}

else{
alert("Please select a role");
}

});