// Search Courses

function searchCourses(){

let input=document.getElementById("searchInput").value.toUpperCase();

let cards=document.getElementsByClassName("course-card");

for(let i=0;i<cards.length;i++){

let title=cards[i].getElementsByTagName("h3")[0];

if(title.innerHTML.toUpperCase().indexOf(input)>-1){

cards[i].style.display="block";

}
else{

cards[i].style.display="none";

}

}

}


// Registration Form

let form=document.getElementById("registrationForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;

let course=document.getElementById("course").value;

document.getElementById("successMessage").innerHTML=
"<h3 style='color:green;'>Registration Successful!</h3>";

localStorage.setItem("studentName",name);

localStorage.setItem("studentCourse",course);

let count=Number(localStorage.getItem("count"))||0;

count++;

localStorage.setItem("count",count);

});

}


// Dashboard

window.onload=function(){

let count=localStorage.getItem("count");

if(document.getElementById("registeredCount")){

document.getElementById("registeredCount").innerHTML=count?count:0;

}

let student=document.getElementById("studentList");

if(student){

let name=localStorage.getItem("studentName");

let course=localStorage.getItem("studentCourse");

if(name && course){

student.innerHTML="<li>"+name+" - "+course+"</li>";

}

}

}
function registerCourse() {

    let name = document.querySelector('input[type="text"]').value;
    let id = document.querySelectorAll('input')[1].value;
    let email = document.querySelector('input[type="email"]').value;

    let department = document.querySelectorAll("select")[0].value;
    let course = document.querySelectorAll("select")[1].value;
    let semester = document.querySelectorAll("select")[2].value;

    if (
        name !== "" &&
        id !== "" &&
        email !== "" &&
        department !== "Select Department" &&
        course !== "Select Course" &&
        semester !== "Semester"
    ) {
        alert("🎉 Registration Successful!");
    } else {
        alert("⚠ Please fill all the details.");
    }
    document.getElementById("registrationForm").reset();
}

