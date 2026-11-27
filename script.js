/* =========================================================
   SKILLSWAP INTERACTIVE EXPERIENCE
========================================================= */


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================================================
   CURSOR FOLLOW GLOW
========================================================= */

const cursorGlow =
    document.querySelector(".cursor-glow");

let mouseX = 0;
let mouseY = 0;

let glowX = 0;
let glowY = 0;

window.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

});

function animateCursor() {

    glowX +=
        (mouseX - glowX) * 0.08;

    glowY +=
        (mouseY - glowY) * 0.08;

    cursorGlow.style.transform =
        `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);

}

animateCursor();


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const mobileMenu =
    document.getElementById("mobileMenu");

const mobileNav =
    document.getElementById("mobileNav");

mobileMenu.addEventListener("click", () => {

    mobileNav.classList.toggle("open");

});


document.querySelectorAll(".mobile-nav a")
.forEach(link => {

    link.addEventListener("click", () => {

        mobileNav.classList.remove("open");

    });

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navItems =
    document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (
            window.scrollY >=
            sectionTop
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navItems.forEach(item => {

        item.classList.remove("active");

        const target =
            item.getAttribute("href");

        if (target === `#${current}`) {

            item.classList.add("active");

        }

    });

});


/* =========================================================
   DYNAMIC HERO WORD
========================================================= */

const changingWord =
    document.getElementById("changingWord");

const words = [
    "skills.",
    "ideas.",
    "possibilities.",
    "knowledge."
];

let wordIndex = 0;

function changeWord() {

    changingWord.style.opacity = "0";
    changingWord.style.transform = "translateY(8px)";

    setTimeout(() => {

        wordIndex =
            (wordIndex + 1) % words.length;

        changingWord.textContent =
            words[wordIndex];

        changingWord.style.opacity = "1";
        changingWord.style.transform =
            "translateY(0)";

    }, 300);

}

setInterval(changeWord, 2600);
/* =========================================================
   REVEAL ON SCROLL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   COUNTER ANIMATION
========================================================= */

const counters =
    document.querySelectorAll("[data-count]");

const counterObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting)
                    return;

                const counter =
                    entry.target;

                const target =
                    Number(
                        counter.dataset.count
                    );

                let current = 0;

                const duration = 1300;

                const increment =
                    target /
                    (duration / 16);

                function updateCounter() {

                    current += increment;

                    if (current < target) {

                        counter.textContent =
                            Math.floor(current);

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.textContent =
                            target >= 1000
                                ? "1K+"
                                : target + "+";

                        if (target === 99) {

                            counter.textContent =
                                "99%";

                        }

                    }

                }

                updateCounter();

                counterObserver.unobserve(
                    counter
                );

            });

        },
        {
            threshold: .7
        }
    );


counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* =========================================================
   MAGNETIC BUTTON EFFECT
========================================================= */

const magneticButtons =
    document.querySelectorAll(".magnetic");

magneticButtons.forEach(button => {

    button.addEventListener(
        "mousemove",
        event => {

            const rect =
                button.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left -
                rect.width / 2;

            const y =
                event.clientY -
                rect.top -
                rect.height / 2;

            button.style.transform =
                `translate(${x * .12}px, ${y * .12}px)`;

        }
    );


    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "";

        }
    );

});


/* =========================================================
   SKILL CARD INTERACTION
========================================================= */

const skillTiles =
    document.querySelectorAll(".skill-tile");

skillTiles.forEach(tile => {

    tile.addEventListener("click", () => {

        const skill =
            tile.querySelector("strong")
            .textContent;

        showToast(
            "Skill selected",
            `${skill} matches are being explored.`
        );

    });

});


/* =========================================================
   MEMBER CARD INTERACTION
========================================================= */

const memberCards =
    document.querySelectorAll(".member-card");

memberCards.forEach(card => {

    card.addEventListener(
        "click",
        event => {

            if (
                event.target.closest(
                    ".call-button"
                )
            ) {
                return;
            }

            const name =
                card.querySelector("h3")
                .textContent;

            showToast(
                `${name} is available`,
                "You can start a skill exchange."
            );

        }
    );

});


/* =========================================================
   CALL BUTTON
========================================================= */

const callButtons =
    document.querySelectorAll(".call-button");

callButtons.forEach(button => {

    button.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            const card =
                button.closest(".member-card");

            const name =
                card.querySelector("h3")
                .textContent;

            showToast(
                `Connect with ${name}`,
                "Connection request ready."
            );

        }
    );

});



/* =========================================================
   DEMO BUTTON
========================================================= */

const demoButton =
    document.getElementById(
        "demoButton"
    );

demoButton.addEventListener(
    "click",
    () => {

        document
            .getElementById("how")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);

/* =========================================================
   FIND MY BEST SKILL MATCH
========================================================= */

const findMatchBtn =
    document.getElementById("findMatchBtn");

if (findMatchBtn) {

    findMatchBtn.addEventListener("click", () => {

        showToast(
            "Finding your best match...",
            "Checking skills, learning goals and availability."
        );

        findMatchBtn.disabled = true;

        const originalText =
            findMatchBtn.innerHTML;

        findMatchBtn.innerHTML = `
            <span class="button-icon">✦</span>
            <span>Finding your best match...</span>
            <span class="button-arrow">⟳</span>
        `;

        setTimeout(() => {

            window.location.href =
                "find-match.html";

        }, 1200);

    });

}
/* =========================================================
   TOAST SYSTEM
========================================================= */

const toast =
    document.getElementById("toast");

const toastTitle =
    document.getElementById(
        "toastTitle"
    );

const toastMessage =
    document.getElementById(
        "toastMessage"
    );

let toastTimer;

function showToast(
    title,
    message
) {

    toastTitle.textContent =
        title;

    toastMessage.textContent =
        message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 3200);

}


/* =========================================================
   RANDOM COMMUNITY ACTIVITY
========================================================= */

const activities = [

    [
        "New skill match",
        "Python ↔ DSA connection found."
    ],

    [
        "Someone joined",
        "A new learner entered the community."
    ],

    [
        "Skill swapped",
        "A learner completed a session."
    ],

    [
        "New connection",
        "Two learners started learning together."
    ]

];

let activityIndex = 0;

setInterval(() => {

    const activity =
        activities[activityIndex];

    showToast(
        activity[0],
        activity[1]
    );

    activityIndex =
        (activityIndex + 1) %
        activities.length;

}, 9000);

/* =========================================================
   NETWORK PARALLAX
========================================================= */

const networkStage =
    document.querySelector(".network-stage");

if (networkStage && window.innerWidth > 750) {

    window.addEventListener("mousemove", event => {

        const x =
            (window.innerWidth / 2 -
            event.clientX) / 100;

        const y =
            (window.innerHeight / 2 -
            event.clientY) / 120;

        networkStage.style.transform =
            `translate(${x}px, ${y}px)`;

    });

}

/* =========================================================
   COMMUNITY SKILLS CLICK
========================================================= */

const floatingSkills =
    document.querySelectorAll(
        ".floating-skill"
    );

floatingSkills.forEach(skill => {

    skill.addEventListener(
        "click",
        () => {

            showToast(
                `${skill.textContent} selected`,
                "Looking for people with this skill."
            );

        }
    );

});


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);
