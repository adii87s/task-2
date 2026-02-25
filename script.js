
document.addEventListener("DOMContentLoaded", function(){

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if(hamburger){
hamburger.addEventListener("click", ()=>{
navLinks.classList.toggle("show");
});
}

const form = document.getElementById("contactForm");
if(form){
form.addEventListener("submit", function(e){
e.preventDefault();
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

if(name==="" || email==="" || message===""){
alert("All fields are required!");
return;
}
if(!email.includes("@") || !email.includes(".")){
alert("Enter valid email!");
return;
}

document.getElementById("popup").style.display="flex";
form.reset();
});
}

});

function closePopup(){
document.getElementById("popup").style.display="none";
}
