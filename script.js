

// ==========================================
// CHAITRA'S PORTFOLIO - MAIN JAVASCRIPT
// ==========================================

console.log("Welcome to Chaitra's Portfolio!");


document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. AUTOMATIC FOOTER YEAR
    // ======================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ======================================
    // 2. MOBILE NAVIGATION
    // ======================================

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    const menu = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menu && navbar) {
        menu.addEventListener("click", () => {
            navbar.classList.toggle("active");
            menu.classList.toggle("active");
        });
    }

    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            navbar?.classList.remove("active");
            menu?.classList.remove("active");
            navLinks?.classList.remove("active");
        });
    });


    // ======================================
    // 3. ANIMATED COUNTERS
    // ======================================

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) return;

        let count = 0;

        const increment = 1;

        function updateCounter() {

            count += increment;

            if (count < target) {
                counter.textContent = count;
                setTimeout(updateCounter, 350);
            } else {
                counter.textContent = target + "+";
            }
        }

        updateCounter();
    });


    // ======================================
    // 4. HERO TYPING ANIMATION
    // ======================================

    const typingElement = document.getElementById("typing");

    if (typingElement) {

        const roles = [
            "Aspiring Software Engineer",
            "Web Developer",
            "Python Programmer",
            "AI Enthusiast"
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                charIndex++;

                typingElement.textContent =
                    currentRole.substring(0, charIndex);

                if (charIndex === currentRole.length) {

                    deleting = true;

                    setTimeout(typeEffect, 800);
                    return;
                }

                setTimeout(typeEffect, 55);

            } else {

                charIndex--;

                typingElement.textContent =
                    currentRole.substring(0, charIndex);

                if (charIndex === 0) {

                    deleting = false;

                    roleIndex = (roleIndex + 1) % roles.length;

                    setTimeout(typeEffect, 200);
                    return;
                }

                setTimeout(typeEffect, 30);
            }
        }

        typeEffect();
    }


    // ======================================
    // 5. ELEMENT REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(
        ".section-title, .skills-card, .skill-card, .project-card, .certificate-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });


        // Section reveal

        const sections = document.querySelectorAll("section");

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    sectionObserver.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.15
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // ======================================
    // 6. BACK TO TOP BUTTON
    // ======================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        function updateBackToTop() {
            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";
        }

        window.addEventListener("scroll", updateBackToTop);

        updateBackToTop();

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // ======================================
    // 7. SMOOTH SCROLLING
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const href = this.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.querySelector(href);

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // ======================================
    // 8. NAVBAR ACTIVE SECTION HIGHLIGHT
    // ======================================

    const navItems = document.querySelectorAll(".nav-links a");

    function updateActiveNav() {

        let current = "";

        document.querySelectorAll("section[id]").forEach(section => {

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= 180) {
                current = section.id;
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });
    }

    window.addEventListener("scroll", updateActiveNav);

    updateActiveNav();

});
