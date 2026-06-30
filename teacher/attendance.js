let presentCount = 0;
let absentCount = 0;

const presentDisplay =
document.getElementById("presentCount");

const absentDisplay =
document.getElementById("absentCount");

document.querySelectorAll(".student")
.forEach(student=>{

const presentBtn =
student.querySelector(".present-btn");

const absentBtn =
student.querySelector(".absent-btn");

let marked = false;

presentBtn.addEventListener("click",()=>{

if(marked) return;

presentBtn.classList.add("present-active");

presentCount++;

presentDisplay.innerText =
presentCount;

marked = true;

});

absentBtn.addEventListener("click",()=>{

if(marked) return;

absentBtn.classList.add("absent-active");

absentCount++;

absentDisplay.innerText =
absentCount;

marked = true;

});

});

document
.getElementById("saveAttendance")
.addEventListener("click",()=>{

alert(
`Attendance Saved

Present: ${presentCount}
Absent: ${absentCount}

WhatsApp messages will be sent to absent parents.`
);

});