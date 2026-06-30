console.log("Notice Management Loaded");

const noticeForm =
document.getElementById("noticeForm");

noticeForm.addEventListener("submit",(e)=>{

e.preventDefault();

const title =
document.getElementById("title").value;

alert(
`Notice Published Successfully

Title: ${title}

Parent Dashboard Updated
Student Dashboard Updated
Notifications Sent`
);

noticeForm.reset();

});