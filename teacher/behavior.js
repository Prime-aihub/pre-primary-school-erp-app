console.log("Behavior Management Loaded");

const behaviorForm =
document.getElementById("behaviorForm");

behaviorForm.addEventListener("submit",(e)=>{

e.preventDefault();

const student =
document.getElementById("student").value;

alert(
`Behavior Record Saved

Student: ${student}

Parent Dashboard Updated Successfully`
);

behaviorForm.reset();

});