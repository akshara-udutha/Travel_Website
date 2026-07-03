// ===============================
// Mobile Navigation Menu
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle) {

menuToggle.addEventListener("click", () => {

navMenu.classList.toggle("show");

});

}

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior: "smooth"

});

});

});

// ===============================
// Contact Form Validation
// ===============================

const form = document.getElementById("bookingForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let phone=document.getElementById("phone").value.trim();

let destination=document.getElementById("destination").value;

let date=document.getElementById("travelDate").value;

if(name==""){

alert("Please enter your name.");

return;

}

if(email==""){

alert("Please enter your email.");

return;

}

if(phone.length<10){

alert("Enter a valid phone number.");

return;

}

if(destination==""){

alert("Please select a destination.");

return;

}

if(date==""){

alert("Please choose a travel date.");

return;

}

alert("🎉 Thank You!\n\nYour booking request has been submitted successfully.\nOur travel team will contact you soon.");

form.reset();

});

}

// ===============================
// Scroll To Top Button
// ===============================

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topBtn";

document.body.appendChild(topButton);

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topButton.style.display="block";

}

else{

topButton.style.display="none";

}

};

topButton.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ===============================
// Active Navigation Link
// ===============================

const currentPage=window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link=>{

if(link.getAttribute("href")==currentPage){

link.classList.add("active");

}

});

// ===============================
// Responsive Screen Detection
// ===============================

function screenSize(){

if(window.innerWidth<=768){

console.log("Mobile View");

}

else if(window.innerWidth<=1024){

console.log("Tablet View");

}

else{

console.log("Laptop/Desktop View");

}

}

screenSize();

window.addEventListener("resize",screenSize);