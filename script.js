
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

// Create mobile menu button
const menuButton = document.createElement("button");

menuButton.className = "menu-toggle";
menuButton.innerHTML = "☰";
menuButton.setAttribute("aria-label", "Toggle navigation");

navbar.insertBefore(menuButton, navLinks);

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    navbar.classList.toggle("menu-open");

    menuButton.innerHTML = navLinks.classList.contains("active")
        ? "✕"
        : "☰";

});


// =====================================
// 2. CLOSE MENU AFTER CLICK
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuButton.innerHTML = "☰";

    });

});


// =====================================
// 3. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .info-card, .skills-list span, .project-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// =====================================
// 4. ACTIVE NAVIGATION LINK
// =====================================

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// =====================================
// 5. AUTOMATIC FOOTER YEAR
// =====================================

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.innerHTML =
        `© ${new Date().getFullYear()} Priyanka. Made with care and creativity.`;

}


// =====================================
// 6. BACK TO TOP ON LOGO CLICK
// =====================================

const logo = document.querySelector(".logo");

logo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// WEBSITE INITIALIZED
// =====================================

console.log("Priyanka's Portfolio Website Loaded Successfully!");
