document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 1. Loader Animation
    const tlLoader = gsap.timeline();
    tlLoader.to(".loader-text span", {
        duration: 0.5,
        color: "#fff",
        repeat: 3,
        yoyo: true,
        ease: "power2.inOut"
    });
    tlLoader.to(".loader-wrapper", {
        duration: 1,
        y: "-100%",
        ease: "power4.inOut",
        delay: 0.5,
        onComplete: () => {
            document.querySelector('.loader-wrapper').style.display = 'none';
            initMainAnimations();
        }
    });

    function initMainAnimations() {
        // 2. Navbar Scroll Effect
        const header = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // 3. Hero Animations
        gsap.from(".reveal-text", {
            duration: 1.2,
            y: 50,
            opacity: 0,
            stagger: 0.3,
            ease: "power3.out"
        });

        gsap.from(".hero-bg img", {
            duration: 2,
            scale: 1.2,
            ease: "power2.out"
        });

        // 4. Parallax Hero Background
        gsap.to(".parallax-bg", {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // 5. Scroll Reveals
        gsap.utils.toArray(".reveal-up").forEach(elem => {
            gsap.from(elem, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%",
                }
            });
        });

        gsap.from(".reveal-img", {
            scale: 0.8,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".reveal-img",
                start: "top 80%",
            }
        });

        // Staggered Service Cards
        gsap.from(".service-card", {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".services-grid",
                start: "top 80%",
            }
        });

        // 6. Gallery Hover & Reveal
        gsap.from(".gallery-item", {
            scale: 0.5,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".gallery-grid",
                start: "top 85%",
            }
        });

        // 7. Stats Number Counting
        gsap.utils.toArray(".stat-item h3").forEach(stat => {
            const endValue = parseInt(stat.innerText);
            stat.innerText = '0';
            gsap.to(stat, {
                innerText: endValue,
                duration: 2,
                snap: { innerText: 1 },
                scrollTrigger: {
                    trigger: stat,
                    start: "top 90%",
                }
            });
        });

        // 8. Mobile Menu Toggle (Simplified)
        const menuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        
        menuBtn.addEventListener('click', () => {
            // This would normally open a full screen menu, keeping it simple for now
            alert("Mobile Menu: Please use the floating WhatsApp or Call buttons for immediate contact!");
        });
    }

    // 9. Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: { y: target, offsetY: 70 },
                    ease: "power3.inOut"
                });
            }
        });
    });

});
