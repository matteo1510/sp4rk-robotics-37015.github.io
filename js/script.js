
// MENU MOBILE

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// CHIUSURA MENU DOPO AVER CLICCATO UN LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ANNO AUTOMATICO NEL FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();
