const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

function openImage(src){
    window.open(src, "_blank");
}

// CONTACT FORM

const scriptURL = "https://script.google.com/macros/s/AKfycbwDbMTpT7-IlGUNNoK8qz5O-CnzlITBmxa-jd-Efqy55yc23YcKHjNXxs9tLVt61YENDg/exec";

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
        name: form.name.value,
        email: form.email.value,
        message: form.message.value
    };

    try{

        const response = await fetch(scriptURL,{
            method:"POST",
            body:JSON.stringify(data)
        });

        alert("Message sent successfully!");

        form.reset();

    }catch(error){

        alert("Something went wrong!");

    }

});

const words = [
    "Social Media Manager",
    "Aspiring Web Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function type(){

    const current = words[wordIndex];

    if(!isDeleting){
        typing.textContent = current.substring(0,charIndex++);
    }else{
        typing.textContent = current.substring(0,charIndex--);
    }

    let speed = 100;

    if(!isDeleting && charIndex === current.length+1){
        speed = 1500;
        isDeleting = true;
    }

    if(isDeleting && charIndex === 0){
        isDeleting = false;
        wordIndex = (wordIndex+1)%words.length;
    }

    setTimeout(type,speed);
}

type();

window.addEventListener("DOMContentLoaded",()=>{

    AOS.init({
        duration:1000,
        once:true,
        offset:120
    });

});


const themeToggle = document.getElementById("themeToggle");
const icon = themeToggle.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
    document.body.classList.add("dark-mode");
    icon.classList.replace("fa-moon","fa-sun");
}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        icon.classList.replace("fa-moon","fa-sun");
        localStorage.setItem("theme","dark");

    }else{

        icon.classList.replace("fa-sun","fa-moon");
        localStorage.setItem("theme","light");

    }

});