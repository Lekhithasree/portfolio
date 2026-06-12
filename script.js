// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navLinkEls = document.querySelectorAll(".nav-link");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinkEls.forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");

function setActiveLink() {
    let current = "";
    sections.forEach((sec) => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 120;
        const height = sec.offsetHeight;
        if (top >= offset && top < offset + height) {
            current = sec.getAttribute("id");
        }
    });

    navLinkEls.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href") === `#${current}`) a.classList.add("active");
    });
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
}, {
    threshold: 0.15
});

revealEls.forEach((el) => observer.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form validation
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

function setError(id, message) {
    const field = document.getElementById(id).closest(".field");
    field.querySelector(".error").textContent = message;
}

function clearError(id) {
    const field = document.getElementById(id).closest(".field");
    field.querySelector(".error").textContent = "";
}

function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    let ok = true;

    if (name.length < 2) {
        setError("name", "Please enter your name.");
        ok = false;
    } else clearError("name");

    if (!isEmail(email)) {
        setError("email", "Please enter a valid email.");
        ok = false;
    } else clearError("email");

    if (message.length < 10) {
        setError("message", "Message should be at least 10 characters.");
        ok = false;
    } else clearError("message");

    if (!ok) {
        formNote.textContent = "Fix the errors above and try again.";
        return;
    }

    formNote.textContent = "✅ Message ready! (Connect backend to send it.)";
    form.reset();
});