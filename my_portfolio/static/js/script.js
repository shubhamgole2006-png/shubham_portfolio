const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");

if (menuToggle && primaryMenu) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        primaryMenu.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        primaryMenu.classList.toggle("is-open", !isExpanded);
    });

    primaryMenu.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });
}

// Hero text animation
document.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap !== "undefined") {
        gsap.from(".hero h1", {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(".hero p", {
            y: 30,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: "power3.out"
        });
    }
});

// Profile image tilt effect
const profileImage = document.querySelector(".portrait-card");

if (profileImage) {
    profileImage.addEventListener("mousemove", (event) => {
        const rect = profileImage.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -10;
        const rotateY = ((x / rect.width) - 0.5) * 10;

        profileImage.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    profileImage.addEventListener("mouseleave", () => {
        profileImage.style.transform =
            "perspective(800px) rotateX(0deg) rotateY(0deg)";
    });
}


// Skills cards scroll reveal
const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

skillCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 100}ms`;
    skillObserver.observe(card);
});
