/* =====================================================
   SKILLSWAP COMMUNITY JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const mobileToggle =
    document.getElementById("mobileToggle");

const mobileMenu =
    document.getElementById("mobileMenu");


if (mobileToggle && mobileMenu) {

    mobileToggle.addEventListener(
        "click",
        () => {

            mobileMenu.classList.toggle("open");

        }
    );


    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener(
            "click",
            () => {

                mobileMenu.classList.remove("open");

            }
        );

    });

}



/* =====================================================
   TOAST
===================================================== */

const toast =
    document.getElementById("toast");

const toastTitle =
    document.getElementById("toastTitle");

const toastMessage =
    document.getElementById("toastMessage");


let toastTimer;


function showToast(title, message) {

    if (!toast) return;

    toastTitle.textContent = title;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(
        () => {

            toast.classList.remove("show");

        },
        3000
    );

}



/* =====================================================
   COUNTER ANIMATION
===================================================== */

const counters =
    document.querySelectorAll(
        "[data-target]"
    );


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
                        counter.dataset.target
                    );


                let current = 0;

                const duration = 1400;

                const increment =
                    target / (duration / 16);


                function updateCounter() {

                    current += increment;

                    if (current < target) {

                        counter.textContent =
                            Math.floor(current) + "+";

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.textContent =
                            target + "+";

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



/* =====================================================
   EXPLORE COMMUNITY BUTTON
===================================================== */

const exploreCommunityBtn =
    document.getElementById(
        "exploreCommunityBtn"
    );


if (exploreCommunityBtn) {

    exploreCommunityBtn.addEventListener(
        "click",
        () => {

            document
                .querySelector(".discovery-section")
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }
    );

}



/* =====================================================
   CHALLENGE BUTTON
===================================================== */

const challengeBtn =
    document.getElementById(
        "challengeBtn"
    );


if (challengeBtn) {

    challengeBtn.addEventListener(
        "click",
        () => {

            document
                .getElementById("challenge")
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }
    );

}



/* =====================================================
   CONNECT BUTTONS
===================================================== */

const connectButtons =
    document.querySelectorAll(
        ".connect-btn"
    );


connectButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const person =
                button.dataset.person;


            button.innerHTML =
                `<i class="fa-solid fa-check"></i>
                 Connected`;

            button.style.background =
                "#2aa987";


            showToast(
                "Connection request sent",
                `You are now connected with ${person}.`
            );


            setTimeout(
                () => {

                    button.innerHTML =
                        `Connect
                         <i class="fa-solid fa-arrow-right"></i>`;

                    button.style.background =
                        "";

                },
                2500
            );

        }
    );

});



/* =====================================================
   CHALLENGE ACTION
===================================================== */

const startChallenge =
    document.getElementById(
        "startChallenge"
    );


const discoverChallenges =
    document.getElementById(
        "discoverChallenges"
    );


function openChallenge() {

    showToast(
        "Challenge ready!",
        "Your daily challenge space is being prepared."
    );

}


if (startChallenge) {

    startChallenge.addEventListener(
        "click",
        openChallenge
    );

}


if (discoverChallenges) {

    discoverChallenges.addEventListener(
        "click",
        openChallenge
    );

}



/* =====================================================
   DYNAMIC ACTIVITY
===================================================== */

const activityFeed =
    document.getElementById(
        "activityFeed"
    );


const activityMessages = [

    {
        icon: "fa-solid fa-bolt",
        title: "Daily challenge is gaining attention",
        text: "More learners are joining today's challenge."
    },

    {
        icon: "fa-solid fa-arrows-rotate",
        title: "A new skill exchange is active",
        text: "The community is actively sharing knowledge."
    },

    {
        icon: "fa-solid fa-seedling",
        title: "Beginner journey updated",
        text: "Consistency can unlock new learning opportunities."
    }

];


let activityIndex = 0;


function addActivity() {

    if (!activityFeed) return;


    activityIndex =
        activityIndex %
        activityMessages.length;


    const data =
        activityMessages[
            activityIndex
        ];


    const article =
        document.createElement("article");


    article.className =
        "activity-card";


    article.style.opacity = "0";

    article.style.transform =
        "translateY(12px)";


    article.innerHTML = `

        <div class="activity-icon exchange-icon">

            <i class="${data.icon}"></i>

        </div>

        <div class="activity-content">

            <strong>
                ${data.title}
            </strong>

            <p>
                ${data.text}
            </p>

            <small>
                <i class="fa-regular fa-clock"></i>
                just now
            </small>

        </div>

        <span class="activity-status">
            LIVE
        </span>

    `;


    activityFeed.prepend(article);


    requestAnimationFrame(() => {

        article.style.transition =
            "opacity .4s ease, transform .4s ease";

        article.style.opacity = "1";

        article.style.transform =
            "translateY(0)";

    });


    const cards =
        activityFeed.querySelectorAll(
            ".activity-card"
        );


    if (cards.length > 5) {

        cards[cards.length - 1].remove();

    }


    activityIndex++;

}


setInterval(
    addActivity,
    9000
);



/* =====================================================
   CHALLENGE WINDOW INTERACTION
===================================================== */

const challengeWindow =
    document.querySelector(
        ".challenge-window"
    );


if (challengeWindow) {

    challengeWindow.addEventListener(
        "click",
        () => {

            showToast(
                "Challenge opened",
                "Complete the challenge to earn community points."
            );

        }
    );

}



/* =====================================================
   CARD TILT
===================================================== */

const discoveryCards =
    document.querySelectorAll(
        ".discovery-card"
    );


discoveryCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const rotateY =
                (x - rect.width / 2) /
                35;


            const rotateX =
                -(y - rect.height / 2) /
                35;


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



/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealItems =
    document.querySelectorAll(
        ".activity-card, .person-card, .leader-row"
    );


revealItems.forEach(item => {

    item.style.opacity = "0";

    item.style.transform =
        "translateY(18px)";

    item.style.transition =
        "opacity .6s ease, transform .6s ease";

});


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting)
                    return;


                entry.target.style.opacity =
                    "1";

                entry.target.style.transform =
                    "translateY(0)";


                revealObserver.unobserve(
                    entry.target
                );

            });

        },
        {
            threshold: .15
        }
    );


revealItems.forEach(item => {

    revealObserver.observe(item);

});



/* =====================================================
   NETWORK PARALLAX
===================================================== */

const network =
    document.querySelector(
        ".community-network"
    );


if (network) {

    network.addEventListener(
        "mousemove",
        event => {

            const rect =
                network.getBoundingClientRect();


            const x =
                (event.clientX -
                rect.left) /
                rect.width -
                .5;


            const y =
                (event.clientY -
                rect.top) /
                rect.height -
                .5;


            const core =
                network.querySelector(
                    ".network-core"
                );


            const nodes =
                network.querySelectorAll(
                    ".network-node"
                );


            if (core) {

                core.style.transform =
                    `translate(
                        calc(-50% + ${x * 8}px),
                        calc(-50% + ${y * 8}px)
                    )`;

            }


            nodes.forEach(
                (node,index) => {

                    const amount =
                        (index + 1) * 3;

                    node.style.transform =
                        `translate(
                            ${x * amount}px,
                            ${y * amount}px
                        )`;

                }
            );

        }
    );


    network.addEventListener(
        "mouseleave",
        () => {

            const core =
                network.querySelector(
                    ".network-core"
                );


            const nodes =
                network.querySelectorAll(
                    ".network-node"
                );


            if (core) {

                core.style.transform =
                    "translate(-50%,-50%)";

            }


            nodes.forEach(node => {

                node.style.transform = "";

            });

        }
    );

}



/* =====================================================
   KEYBOARD ACCESSIBILITY
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            mobileMenu?.classList.remove(
                "open"
            );

        }

    }
);
