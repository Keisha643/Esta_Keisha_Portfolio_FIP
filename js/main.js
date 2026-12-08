(() => {
    // console.log();

    // GSAP
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".about-title", {
        opacity: 0,
        y: 80,
        duration: 1
});

    gsap.from(".profile-image", {
        scrollTrigger: {
            trigger: "#about-intro"
        },
        x: -100,
        opacity: 0,
        duration: 1
});

    gsap.from(".bio-content", {
        scrollTrigger: {
            trigger: "#about-intro"
        },
        x: 100,
        opacity: 0,
        duration: 1
});

    gsap.from("#journey article", {
        scrollTrigger: {
            trigger: "#journey"
        },
        opacity: 0,
        y: 100
});

    gsap.from(".resume-card", {
        scrollTrigger: {
            trigger: "#resume",
            start: "top 80%"
        },
        opacity: 0,
        scale: 0.9,
        duration: 1
});

    
    


    // Variables
    const heroHeading = document.querySelector(".hero-content h2");
    const heroParagraph = document.querySelector(".hero-content p");
    const heroButton = document.querySelector(".home-btn");
    const navigation = document.querySelector(".navigation");
    const heroImage = document.querySelector(".hero-image");
    const heroBlob = document.querySelector(".hero-blob");
    const projectCards = document.querySelectorAll(".project-card");
    const skillCards = document.querySelectorAll("#skills .skill-card");
    const toolCards = document.querySelectorAll("#tools .skill-card");
    const homeButtons = document.querySelectorAll(
        ".home-btn, .learn-btn, .project-btn, .contact-btn"
);
    


    // Function
    function pageLoadAnimation() {
    const tl = gsap.timeline();
    tl.from(navigation, {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })

    .from(heroHeading, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=.5")

    .from(heroParagraph, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=.6")

    .from(heroButton, {
        scale: 0.8,
        opacity: 0,
        duration: 0.6
    }, "-=.5");

}

    function floatingBlob() {
        if (!heroBlob) return;
        gsap.to(heroBlob, {
            scale: 1.15,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    function floatingPortrait() {
        if (!heroImage) return;
        gsap.to(heroImage, {
            y: -15,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    function revealAbout() {
        gsap.from("#about-preview", {
            scrollTrigger: {
                trigger: "#about-preview",
                start: "top 80%"
            },

            opacity: 0,
            y: 100,
            duration: 1
        });
    }

    function revealProjects() {
        gsap.from(projectCards, {
            scrollTrigger: {
                trigger: "#featured-projects",
                start: "top 75%"
            },
            y: 100,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        });
    }

    function revealSkills() {
        gsap.from(skillCards, {
            scrollTrigger: {
                trigger: "#skills"
            },
            opacity: 100,
            y: 50,
            stagger: 0.1,
            duration: 0.7,
            ease: "power2.out"
        });
    }

    function revealTools() {
        gsap.from(toolCards, {
            scrollTrigger: {
                trigger: "#tools",
            },
            opacity: 100,
            y: 50,
            stagger: 0.1,
            duration: 0.7,
            ease: "power2.out"
        });
    }

    function revealCTA() {
        gsap.from("#cta", {
            scrollTrigger: {
                trigger: "#cta",
                start: "top 80%"
            },
            opacity: 0,
            scale: 0.9,
            duration: 1
        });
    }

    function revealFooter() {
        gsap.from("#main-footer", {
            scrollTrigger: {
                trigger: "#main-footer",
                start: "top 95%"
            },
            opacity: 0,
            y: 50,
            duration: 1
        });
    }

    function buttonAnimations() {
        homeButtons.forEach(button => {
            button.addEventListener("mouseenter", () => {
                gsap.to(button, {
                    scale: 1.05,
                    duration: 0.3
                });
            });

            button.addEventListener("mouseleave", () => {
                gsap.to(button, {
                    scale: 1,
                    duration: 0.3
                });
            });
        });
    }

    function logoAnimation() {
        const logo = document.querySelector(".ke-logo");
        if (!logo) return;
        logo.addEventListener("mouseenter", () => {
            gsap.to(logo, {
                scale: 1.1,
                rotation: 5,
                duration: 0.4
            });
        });

        logo.addEventListener("mouseleave", () => {
            gsap.to(logo, {
                scale: 1,
                rotation: 0,
                duration: 0.4
            });
        });
    }

    function parallaxHero() {
        window.addEventListener("mousemove", (e) => {
            if (!heroImage) return;
            const xMove = (e.clientX - window.innerWidth / 2) * 0.01;
            const yMove = (e.clientY - window.innerHeight / 2) * 0.01;

            gsap.to(heroImage, {
                x: xMove,
                y: yMove,
                duration: 1
            });
        });
    }

pageLoadAnimation();

floatingBlob();

floatingPortrait();

revealAbout();

revealProjects();

revealSkills();

revealTools();

revealCTA();

revealFooter();

buttonAnimations();

logoAnimation();

parallaxHero();

})();