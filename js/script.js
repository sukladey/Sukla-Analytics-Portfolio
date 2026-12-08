
/* =====================================
   SUKLA ANALYTICS
   MAIN JAVASCRIPT
===================================== */

console.log("Sukla Analytics Portfolio Loaded Successfully!");

// Mobile Navigation
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


// Contact Form - Opens the user's email application

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#contact-name").value;
        const email = document.querySelector("#contact-email").value;
        const subject = document.querySelector("#contact-subject").value;
        const message = document.querySelector("#contact-message").value;

        const body = `
Name: ${name}
Email: ${email}

Message:
${message}
        `;

        const mailtoLink =
            `mailto:suklad342@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;

    });

}



// Active Navigation While Scrolling
const pageSections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navigationLinks.forEach((link) => {
                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    },
    {
        root: null,
        threshold: 0.25
    }
);

pageSections.forEach((section) => {
    sectionObserver.observe(section);
});


// Back to Top Button
const backToTopButton = document.querySelector("#back-to-top");

if (backToTopButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}



// Page Loading Animation
window.addEventListener("load", () => {
    const preloader = document.querySelector("#preloader");

    if (preloader) {
        preloader.classList.add("hide");

        setTimeout(() => {
            preloader.remove();
        }, 600);
    }
});
