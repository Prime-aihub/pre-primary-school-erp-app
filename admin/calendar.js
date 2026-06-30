console.log("Calendar Management Loaded");

const eventForm =
document.getElementById("eventForm");

eventForm.addEventListener("submit",(e)=>{

e.preventDefault();

const title =
document.getElementById("eventTitle").value;

alert(
`Event Added Successfully

${title}

Visible To:
✓ Parents
✓ Students
✓ Teachers`
);

eventForm.reset();

});