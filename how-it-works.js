/* ==========================================
   SKILLSWAP — HOW IT WORKS
   Dynamic interactions
========================================== */


/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(
        ".journey-card, .path-card, .loop-copy, .loop-visual"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity .7s ease, transform .7s ease";

    revealObserver.observe(element);

});


/* ================= ADD VISIBLE STYLE ================= */

const revealStyle =
document.createElement("style");

revealStyle.textContent = `

    .journey-card.visible,
    .path-card.visible,
    .loop-copy.visible,
    .loop-visual.visible {

        opacity: 1 !important;

        transform:
            translateY(0) !important;
    }

`;

document.head.appendChild(revealStyle);


/* ================= CARD TILT ================= */

const cards =
document.querySelectorAll(
    ".journey-card, .path-card"
);


cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                (y - centerY) / 45;

            const rotateY =
                (centerX - x) / 45;

            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform = "";

        }
    );

});


/* ================= MOUSE GLOW ================= */

const hero =
document.querySelector(".hero");


hero.addEventListener(
    "mousemove",
    event => {

        const x =
            event.clientX;

        const y =
            event.clientY;

        document.documentElement.style.setProperty(
            "--mouse-x",
            `${x}px`
        );

        document.documentElement.style.setProperty(
            "--mouse-y",
            `${y}px`
        );

    }
);


/* ================= BUTTON CLICK FEEDBACK ================= */

document.querySelectorAll(
    ".primary-btn, .secondary-btn, .path-button, .cta-primary"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            button.style.transform =
                "scale(.96)";

            setTimeout(() => {

                button.style.transform = "";

            }, 130);

        }
    );

});


/* ================= PROGRESS ANIMATION ================= */

const progress =
document.querySelector(".progress span");


if (progress) {

    const progressObserver =
        new IntersectionObserver(
            entries => {

                if (
                    entries[0].isIntersecting
                ) {

                    progress.style.width =
                        "78%";

                    progressObserver.disconnect();

                }

            }
        );

    progress.style.width = "0%";

    progressObserver.observe(
        progress
    );

}


/* ================= ACTIVE NAV ================= */

window.addEventListener(
    "scroll",
    () => {

        const sections =
            document.querySelectorAll(
                "section[id]"
            );

        const links =
            document.querySelectorAll(
                ".nav-links a"
            );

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

        links.forEach(link => {

            link.classList.remove("active");

        });

    }
);
