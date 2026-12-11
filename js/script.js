
// ==============================
// DARK AND LIGHT MODE
// ==============================

const themeToggle = document.querySelector(".theme-toggle");

themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "☾" : "☀";
});


// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
    navLinks?.classList.toggle("active");
});


// ==============================
// CLOSE MENU AFTER CLICKING A LINK
// ==============================

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("active");
    });
});


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 400);
    }
});

backToTop?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// ==============================
// MOUSE FOLLOWING GLOW
// ==============================

const mouseGlow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", (event) => {
    if (mouseGlow) {
        mouseGlow.style.left = `${event.clientX}px`;
        mouseGlow.style.top = `${event.clientY}px`;
    }
});
// ==============================
// SLIDING NAVIGATION INDICATOR
// ==============================

const navIndicator = document.querySelector(".nav-indicator");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");

function moveIndicator(link) {
    if (!navIndicator || !link) return;

    navIndicator.style.width = `${link.offsetWidth}px`;
    navIndicator.style.left = `${link.offsetLeft}px`;
}

function updateActiveNav() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    const activeLink = document.querySelector(
        `.nav-links a[href="#${currentSection}"]`
    );

    if (activeLink) {
        navItems.forEach(link => link.classList.remove("active"));
        activeLink.classList.add("active");
        moveIndicator(activeLink);
    }
}

// Update when scrolling
window.addEventListener("scroll", updateActiveNav);

// Update when clicking navigation links
navItems.forEach(link => {
    link.addEventListener("click", () => {
        setTimeout(updateActiveNav, 100);
    });
});

// Initial position
window.addEventListener("load", updateActiveNav);

// Reposition when resizing
window.addEventListener("resize", updateActiveNav);

window.addEventListener("resize", () => {
    const activeLink = document.querySelector(".nav-links a.active");
    moveIndicator(activeLink || navItems[0]);
});