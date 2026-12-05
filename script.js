const text = "Java Backend Developer";

let index = 0;

function typeEffect() {

    if (index < text.length) {

        document.getElementById("typing").textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}

typeEffect();


const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", function() {

    navMenu.classList.toggle("active");

});

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

});

sections.forEach((section) => {

    section.classList.add("reveal");

    observer.observe(section);

});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields!";

        formMessage.style.color = "red";

    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.textContent = "Please enter a valid email!";

        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Message submitted successfully!";

        formMessage.style.color = "lightgreen";

        contactForm.reset();

    }

});
