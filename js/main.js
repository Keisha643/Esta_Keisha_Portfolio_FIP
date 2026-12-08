(() => {
    // console.log();

    // GSAP

    gsap.registerPlugin(ScrollTrigger);


    // VARIABLES

    // Shared

    const navigation = document.querySelector(".navigation");
    const homeButtons = document.querySelectorAll(
        ".home-btn, .learn-btn, .project-btn, .contact-btn"
    );

    // Home Page

    const heroHeading = document.querySelector(".hero-content h2");
    const heroParagraph = document.querySelector(".hero-content p");
    const heroButton = document.querySelector(".home-btn");
    const heroImage = document.querySelector(".hero-image");
    const heroBlob = document.querySelector(".hero-blob");

    const featuredProjectCards = document.querySelectorAll(
        "#featured-projects .project-card"
    );

    // const homeSkillCards = document.querySelectorAll(
    //     "#skills .skill-card"
    // );

    // const homeToolCards = document.querySelectorAll(
    //     "#tools .skill-card"
    // );

    // Contact Page

    const contactHeading = document.querySelector(
        "#contact-hero .page-heading"
    );

    const contactDetails = document.querySelector(
        ".contact-details"
    );

    const contactForm = document.querySelector(
        ".contact-form article"
    );

    const faqItems = document.querySelectorAll(
        ".contact-faq details"
    );


    // FUNCTIONS

    function pageLoadAnimation() {

        if (!heroHeading) return;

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

        const section = document.querySelector("#about-preview");

        if (!section) return;

        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%"
            },

            opacity: 0,
            y: 100,
            duration: 1
        });

    }

    function revealProjects() {

        if (!featuredProjectCards.length) return;

        gsap.from(featuredProjectCards, {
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

        if (!homeSkillCards.length) return;

        gsap.from(homeSkillCards, {
            scrollTrigger: {
                trigger: "#skills",
                start: "top 80%"
            },

            opacity: 0,

            y: 50,

            stagger: 0.1,

            duration: 0.7,

            ease: "power2.out"
        });

    }

    function revealTools() {

        if (!homeToolCards.length) return;

        gsap.from(homeToolCards, {
            scrollTrigger: {
                trigger: "#tools",
                start: "top 80%"
            },

            opacity: 0,

            y: 50,

            stagger: 0.1,

            duration: 0.7,

            ease: "power2.out"
        });

    }

    function revealCTA() {

        const cta = document.querySelector("#cta");

        if (!cta) return;

        gsap.from(cta, {
            scrollTrigger: {
                trigger: cta,
                start: "top 80%"
            },

            opacity: 0,

            scale: 0.9,

            duration: 1
        });

    }

    function revealAboutHero() {

        const aboutTitle = document.querySelector(".about-title");

        if (!aboutTitle) return;

        gsap.from(aboutTitle, {
            opacity: 0,
            y: 80,
            duration: 1
        });

    }

    function revealAboutIntro() {

        const profileImage = document.querySelector(".profile-image");
        const bioContent = document.querySelector(".bio-content");

        if (profileImage) {

            gsap.from(profileImage, {
                scrollTrigger: {
                    trigger: "#about-intro"
                },

                x: -100,
                opacity: 0,
                duration: 1
            });

        }

        if (bioContent) {

            gsap.from(bioContent, {
                scrollTrigger: {
                    trigger: "#about-intro"
                },

                x: 100,
                opacity: 0,
                duration: 1
            });

        }

    }

    function revealJourney() {

        const journeyArticles =
            document.querySelectorAll("#journey article");

        if (!journeyArticles.length) return;

        gsap.from(journeyArticles, {
            scrollTrigger: {
                trigger: "#journey"
            },

            opacity: 0,
            y: 100,

            stagger: 0.15
        });

    }

    function revealResume() {

        const resumeCard =
            document.querySelector(".resume-card");

        if (!resumeCard) return;

        gsap.from(resumeCard, {
            scrollTrigger: {
                trigger: "#resume",
                start: "top 80%"
            },

            opacity: 0,
            scale: 0.9,

            duration: 1
        });

    }

    function revealProjectsHero() {

        const pageHeading =
            document.querySelector("#projects-hero .page-heading");

        if (!pageHeading) return;

        gsap.from(pageHeading, {

            y: 80,

            opacity: 0,

            duration: 1,

            ease: "power3.out"

        });

    }

    function revealProjectGallery() {

        const cards =
            document.querySelectorAll("#project-gallery .project-card");

        if (!cards.length) return;

        gsap.from(cards, {

            scrollTrigger: {

                trigger: "#project-gallery",

                start: "top 80%"
            },

            opacity: 0,

            y: 80,

            stagger: 0.15,

            duration: 0.8
        });

    }

    function revealProcessCards() {

        const processCards =
            document.querySelectorAll("#process article");

        if (!processCards.length) return;

        gsap.from(processCards, {

            scrollTrigger: {

                trigger: "#process",

                start: "top 80%"
            },

            opacity: 0,

            scale: 0.8,

            stagger: 0.15,

            duration: 0.8
        });

    }

    function revealContactHero() {

        if (!contactHeading) return;

        gsap.from(contactHeading, {

            y: 80,

            opacity: 0,

            duration: 1,

            ease: "power3.out"

        });

    }

    function revealContactDetails() {

        if (!contactDetails) return;

        gsap.from(contactDetails, {

            scrollTrigger: {

                trigger: "#contact-info",

                start: "top 80%"
            },

            x: -100,

            opacity: 0,

            duration: 1

        });

    }

    function revealContactForm() {

        if (!contactForm) return;

        gsap.from(contactForm, {

            scrollTrigger: {

                trigger: "#contact-form-section",

                start: "top 80%"
            },

            x: 100,

            opacity: 0,

            duration: 1

        });

    }

    function revealFAQ() {

        if (!faqItems.length) return;

        gsap.from(faqItems, {

            scrollTrigger: {

                trigger: "#contact-faq",

                start: "top 80%"
            },

            y: 50,

            opacity: 0,

            stagger: 0.15,

            duration: 0.7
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

        const logo =
            document.querySelector(".ke-logo");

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

        if (!heroImage) return;

        window.addEventListener("mousemove", (e) => {

            const xMove =
                (e.clientX - window.innerWidth / 2) * 0.01;

            const yMove =
                (e.clientY - window.innerHeight / 2) * 0.01;

            gsap.to(heroImage, {

                x: xMove,

                y: yMove,

                duration: 1

            });

        });

    }

    function revealFooter() {

        const footer =
            document.querySelector("#main-footer");

        if (!footer) return;

        gsap.from(footer, {

            scrollTrigger: {

                trigger: footer,

                start: "top 95%"
            },

            opacity: 0,

            y: 50,

            duration: 1

        });

    }

    // =====================================
    // INITIALIZE
    // =====================================

    pageLoadAnimation();

    floatingBlob();

    floatingPortrait();

    revealAbout();

    revealProjects();

    revealSkills();

    revealTools();

    revealCTA();

    revealAboutHero();

    revealAboutIntro();

    revealJourney();

    revealResume();

    revealProjectsHero();

    revealProjectGallery();

    revealProcessCards();

    revealContactHero();

    revealContactDetails();

    revealContactForm();

    revealFAQ();

    revealFooter();

    buttonAnimations();

    logoAnimation();

    parallaxHero();

})();