// Portfolio scripts: footer year, header shadow, mobile menu,
// scroll reveals, and the contact form.

// Put the current year in the footer
const yearSpan = document.getElementById("year");

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


// Give the header a little shadow once you scroll down
const header = document.getElementById("site-header");

function updateHeader() {
    if (window.scrollY > 10) {
        header.classList.add("is-scrolled");
    } else {
        header.classList.remove("is-scrolled");
    }
}

if (header) {
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
}


// Mobile menu: open and close it, and close it after picking a link
const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");

function closeMenu() {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Escape key closes the menu too
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navigation.classList.contains("is-open")) {
            closeMenu();
            menuButton.focus();
        }
    });
}


// Fade sections in as they scroll into view
const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });
} else {
    // No observer or the visitor prefers less motion, so just show everything
    revealItems.forEach(function (item) {
        item.classList.add("is-visible");
    });
}


// Contact form: send it to Netlify without leaving the page
const form = document.getElementById("contact-form");
const submitButton = document.getElementById("submit-button");
const formStatus = document.getElementById("form-status");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        formStatus.textContent = "";
        formStatus.className = "form-status";

        try {
            const body = new URLSearchParams(new FormData(form)).toString();

            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: body
            });

            if (!response.ok) {
                throw new Error("Form did not send");
            }

            formStatus.textContent = "Thanks, your message was sent. I'll get back to you soon.";
            formStatus.classList.add("is-success");
            form.reset();
        } catch (error) {
            formStatus.textContent = "Something went wrong. You can email me at ismailrehman01@gmail.com instead.";
            formStatus.classList.add("is-error");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send message";
        }
    });
}
