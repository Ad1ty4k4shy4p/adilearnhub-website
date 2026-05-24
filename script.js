// COUNTER ANIMATION

let student = 0;
let project = 0;
let certificate = 0;

let studentCount = document.getElementById("studentCount");
let projectCount = document.getElementById("projectCount");
let certificateCount = document.getElementById("certificateCount");

let counter = setInterval(() => {

  if(student < 500){
    student += 5;
    studentCount.innerHTML = student + "+";
  }

  if(project < 120){
    project += 2;
    projectCount.innerHTML = project + "+";
  }

  if(certificate < 350){
    certificate += 4;
    certificateCount.innerHTML = certificate + "+";
  }

  if(student >= 250 && project >= 120 && certificate >= 100){
    clearInterval(counter);
  }

}, 20);
const words = [
  "Data Analytics",
  "Python",
  "Web Development",
  "AI & ML"
];

let i = 0;

setInterval(() => {

  document.getElementById("changing-text").innerHTML = words[i];

  i++;

  if(i >= words.length){
    i = 0;
  }

}, 2000);