
// =====================================
// 1. DARK / LIGHT THEME
// =====================================

const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn
    ? themeBtn.querySelector("i")
    : null;

// Load saved theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update theme button icon
function updateThemeIcon() {
    if (!themeIcon) return;

    if (document.body.classList.contains("dark-mode")) {
        themeIcon.className = "bi bi-sun-fill";
        themeBtn.setAttribute("aria-label", "Switch to light theme");
        themeBtn.title = "Switch to light theme";
    } else {
        themeIcon.className = "bi bi-moon-fill";
        themeBtn.setAttribute("aria-label", "Switch to dark theme");
        themeBtn.title = "Switch to dark theme";
    }
}

// Set the correct icon when page loads
updateThemeIcon();

// Theme button click
if (themeBtn) {
    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "portfolioTheme",
            isDarkMode ? "dark" : "light"
        );

        updateThemeIcon();
    });
}


// =====================================
// 2. PROJECT FILTERING
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all filter buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Show or hide projects
        projectItems.forEach(function (project) {

            const categories =
                project.dataset.category.split(" ");

            if (
                selectedFilter === "all" ||
                categories.includes(selectedFilter)
            ) {
                project.classList.remove("d-none");
            } else {
                project.classList.add("d-none");
            }

        });

    });

});


// =====================================
// 3. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        // Check empty values
        if (name === "" || email === "" || message === "") {
            formMessage.textContent =
                "Please fill in all fields.";

            formMessage.style.color = "red";
            return;
        }

        // Check email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "red";
            return;
        }

        // Replace this with your real email address
        const recipient = "YOUR_EMAIL@example.com";

        const subject = encodeURIComponent(
            "Portfolio Contact - Message from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        formMessage.textContent =
            "Opening your email application...";

        formMessage.style.color = "green";

        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;

    });

}


// =====================================
// 4. MOBILE NAVBAR CLOSE
// =====================================

const navLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (
            navbarMenu &&
            navbarMenu.classList.contains("show")
        ) {
            const menu =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();
        }

    });

});


// =====================================
// 5. ACTIVE NAVIGATION ON SCROLL
// =====================================

const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();


// =====================================
// 6. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #experience, #contact"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(function (element) {
        element.classList.add("active");
    });

}


// =====================================
// 7. TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typing-text");

if (typingText) {

    const roles = [
        "Software Developer",
        "Python Full Stack Developer",
        "Web Developer"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentRole.substring(0, characterIndex);

        let speed = deleting ? 50 : 100;

        if (
            !deleting &&
            characterIndex === currentRole.length
        ) {
            deleting = true;
            speed = 1200;
        }

        else if (
            deleting &&
            characterIndex === 0
        ) {
            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;

            speed = 400;
        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}
