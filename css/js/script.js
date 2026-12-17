
// =====================================
// 1. DARK AND LIGHT MODE
// =====================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark-mode")) {

        icon.classList.replace("bi-moon-stars-fill", "bi-sun-fill");

        localStorage.setItem("portfolioTheme", "dark");

    } else {

        icon.classList.replace("bi-sun-fill", "bi-moon-stars-fill");

        localStorage.setItem("portfolioTheme", "light");

    }

});


// Load previously selected theme

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeBtn.querySelector("i").className = "bi bi-sun-fill";

}


// =====================================
// 2. PROJECT FILTERING
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Activate clicked button

        button.classList.add("active");

        // Get selected category

        const selectedFilter = button.dataset.filter;

        // Check each project

        projectItems.forEach(function (project) {

            const categories = project.dataset.category.split(" ");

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
// 3. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    // Stop default form submission

    event.preventDefault();

    // Get input values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty values

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "red";

        return;

    }


    // Check email format

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";

        formMessage.style.color = "red";

        return;

    }


    // Open the user's email application

    const subject = encodeURIComponent(
        "Portfolio Contact - Message from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const recipient = "YOUR_EMAIL@example.com";

    formMessage.textContent = "Opening your email application...";

    formMessage.style.color = "green";

    window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

});


// =====================================
// 4. NAVBAR CLICK
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Close mobile menu after clicking a link

        if (navbarMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();

        }

    });

});


// =====================================
// 5. ACTIVE NAVIGATION ON SCROLL
// =====================================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});
