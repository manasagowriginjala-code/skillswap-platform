/* =========================================================
   SKILLSWAP — CHALLENGES ENGINE
   challenges.js
========================================================= */

"use strict";


/* =========================================================
   GLOBAL STATE
========================================================= */

const defaultState = {
    xp: 0,
    streak: 7,
    completed: 0,
    points: 1240,
    savedChallenges: [],
    completedChallenges: [],
    registeredContests: [],
    lastVisit: null
};


let state =
    JSON.parse(localStorage.getItem("skillswapChallengeState"))
    || defaultState;


function saveState() {

    localStorage.setItem(
        "skillswapChallengeState",
        JSON.stringify(state)
    );

}


/* =========================================================
   DOM HELPERS
========================================================= */

const $ = selector =>
    document.querySelector(selector);


const $$ = selector =>
    document.querySelectorAll(selector);


function showToast(message, type = "success") {

    let toast = $("#challengeToast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "challengeToast";

        toast.innerHTML = `
            <div class="challenge-toast-icon">✓</div>
            <div class="challenge-toast-content">
                <strong>SkillSwap</strong>
                <span></span>
            </div>
        `;

        document.body.appendChild(toast);

    }


    const text = toast.querySelector("span");
    const icon = toast.querySelector(".challenge-toast-icon");

    text.textContent = message;

    icon.textContent =
        type === "error" ? "!" :
        type === "xp" ? "★" :
        "✓";


    toast.classList.remove("show");

    void toast.offsetWidth;

    toast.classList.add("show");


    clearTimeout(window.challengeToastTimer);

    window.challengeToastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

}


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializePage();

});


function initializePage() {

    updateUserStats();

    setupFilters();

    setupSearch();

    setupChallengeCards();

    setupContestCards();

    setupSaveButtons();

    setupDailyChallenge();

    setupLeaderboard();

    setupNavigation();

    setupScrollReveal();

    startDailyTimer();

    updateStreak();

    restoreSavedChallenges();

    animateNumbers();

}


/* =========================================================
   USER STATS
========================================================= */

function updateUserStats() {

    const xpElements =
        $$("[data-user-xp], .user-xp, #userXP");


    xpElements.forEach(element => {

        element.textContent =
            state.xp.toLocaleString();

    });


    const streakElements =
        $$("[data-streak], .streak-value, #streakValue");


    streakElements.forEach(element => {

        element.textContent =
            state.streak;

    });


    const pointElements =
        $$("[data-points], .points-value, #userPoints");


    pointElements.forEach(element => {

        element.textContent =
            state.points.toLocaleString();

    });


    const completedElements =
        $$("[data-completed], #completedCount");


    completedElements.forEach(element => {

        element.textContent =
            state.completed;

    });

}


/* =========================================================
   FILTER SYSTEM
========================================================= */

function setupFilters() {

    const filterButtons =
        $$(".filter-btn, [data-filter]");


    if (!filterButtons.length)
        return;


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );


            button.classList.add("active");


            const filter =
                button.dataset.filter ||
                button.textContent
                    .trim()
                    .toLowerCase();


            filterChallenges(filter);

        });

    });

}


function filterChallenges(filter) {

    const cards =
        $$(".challenge-card, [data-category]");


    let visibleCount = 0;


    cards.forEach(card => {

        const category =
            (card.dataset.category || "")
            .toLowerCase();


        const difficulty =
            (card.dataset.difficulty || "")
            .toLowerCase();


        const type =
            (card.dataset.type || "")
            .toLowerCase();


        const title =
            card.querySelector("h3, h2, .challenge-title")
                ?.textContent
                .toLowerCase() || "";


        let visible = false;


        if (
            filter === "all" ||
            filter === "everything"
        ) {

            visible = true;

        }
        else {

            visible =
                category.includes(filter) ||
                difficulty.includes(filter) ||
                type.includes(filter) ||
                title.includes(filter);

        }


        card.style.display =
            visible ? "" : "none";


        if (visible)
            visibleCount++;

    });


    showEmptyState(visibleCount);

}


/* =========================================================
   SEARCH
========================================================= */

function setupSearch() {

    const searchInput =
        $("#challengeSearch") ||
        $(".challenge-search input") ||
        $('input[type="search"]');


    if (!searchInput)
        return;


    searchInput.addEventListener(
        "input",
        event => {

            const query =
                event.target.value
                    .trim()
                    .toLowerCase();


            const cards =
                $$(".challenge-card, [data-category]");


            let visible = 0;


            cards.forEach(card => {

                const content =
                    card.textContent
                        .toLowerCase();


                const match =
                    content.includes(query);


                card.style.display =
                    match ? "" : "none";


                if (match)
                    visible++;

            });


            showEmptyState(visible);

        }
    );

}


function showEmptyState(count) {

    let empty =
        $("#challengeEmptyState");


    if (count > 0) {

        if (empty)
            empty.style.display = "none";

        return;

    }


    if (!empty) {

        empty =
            document.createElement("div");

        empty.id =
            "challengeEmptyState";

        empty.innerHTML = `
            <div class="empty-icon">🔎</div>
            <h3>No challenges found</h3>
            <p>Try another category or search term.</p>
            <button type="button" id="resetChallengeFilter">
                Show All Challenges
            </button>
        `;

        const container =
            $(".challenges-grid") ||
            $(".challenge-grid") ||
            $("main");


        if (container)
            container.appendChild(empty);


        $("#resetChallengeFilter")
            ?.addEventListener("click", () => {

                $$(".challenge-card, [data-category]")
                    .forEach(card => {

                        card.style.display = "";

                    });


                const search =
                    $("#challengeSearch");

                if (search)
                    search.value = "";


                $$(".filter-btn, [data-filter]")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );

            });

    }


    empty.style.display = "block";

}


/* =========================================================
   CHALLENGE CARD INTERACTION
========================================================= */

function setupChallengeCards() {

    const cards =
        $$(".challenge-card");


    cards.forEach((card, index) => {

        const button =
            card.querySelector(
                ".start-btn, .challenge-btn, .play-btn, [data-action='start']"
            );


        if (button) {

            button.addEventListener("click", event => {

                event.stopPropagation();

                openChallenge(card);

            });

        }


        card.addEventListener("click", event => {

            if (
                event.target.closest("button") ||
                event.target.closest("a")
            )
                return;


            openChallenge(card);

        });


        card.style.setProperty(
            "--challenge-index",
            index
        );

    });

}


function openChallenge(card) {

    const title =
        card.querySelector(
            "h3, h2, .challenge-title"
        )?.textContent
        .trim()
        || "Challenge";


    const challengeId =
        card.dataset.id ||
        slugify(title);


    sessionStorage.setItem(
        "activeChallenge",
        JSON.stringify({
            id: challengeId,
            title: title
        })
    );


    const target =
        card.dataset.href ||
        card.querySelector("a")?.getAttribute("href");


    if (target) {

        window.location.href =
            target;

        return;

    }


    showToast(
        `"${title}" is ready!`,
        "success"
    );

}


/* =========================================================
   SAVE CHALLENGES
========================================================= */

function setupSaveButtons() {

    const buttons =
        $$(
            ".save-challenge, .bookmark-btn, [data-save]"
        );


    buttons.forEach(button => {

        const card =
            button.closest(".challenge-card");


        if (!card)
            return;


        const id =
            card.dataset.id ||
            slugify(
                card.querySelector(
                    "h3, h2"
                )?.textContent || "challenge"
            );


        if (
            state.savedChallenges
                .includes(id)
        ) {

            button.classList.add("saved");

        }


        button.addEventListener("click", event => {

            event.stopPropagation();


            const index =
                state.savedChallenges
                    .indexOf(id);


            if (index === -1) {

                state.savedChallenges.push(id);

                button.classList.add("saved");

                showToast(
                    "Challenge saved to your collection.",
                    "success"
                );

            }
            else {

                state.savedChallenges.splice(
                    index,
                    1
                );

                button.classList.remove("saved");

                showToast(
                    "Challenge removed from saved list.",
                    "success"
                );

            }


            saveState();

        });

    });

}


function restoreSavedChallenges() {

    state.savedChallenges.forEach(id => {

        const card =
            document.querySelector(
                `[data-id="${id}"]`
            );


        if (!card)
            return;


        const button =
            card.querySelector(
                ".save-challenge, .bookmark-btn, [data-save]"
            );


        button?.classList.add("saved");

    });

}


/* =========================================================
   DAILY CHALLENGE
========================================================= */

function setupDailyChallenge() {

    const startButton =
        $("#startDailyChallenge") ||
        $(".daily-challenge .start-btn") ||
        $("[data-daily-start]");


    if (!startButton)
        return;


    startButton.addEventListener(
        "click",
        () => {

            const daily =
                $(".daily-challenge");


            if (daily) {

                daily.classList.add(
                    "challenge-launch"
                );

            }


            showToast(
                "Daily challenge unlocked. Good luck! 🚀",
                "success"
            );


            setTimeout(() => {

                const target =
                    startButton.dataset.href ||
                    daily?.dataset.href;


                if (target) {

                    window.location.href =
                        target;

                }

            }, 700);

        }
    );

}


/* =========================================================
   DAILY COUNTDOWN
========================================================= */

function startDailyTimer() {

    const timer =
        $("#dailyTimer") ||
        $(".daily-timer") ||
        $("[data-countdown]");


    if (!timer)
        return;


    function updateTimer() {

        const now =
            new Date();


        const tomorrow =
            new Date();


        tomorrow.setDate(
            now.getDate() + 1
        );


        tomorrow.setHours(
            0, 0, 0, 0
        );


        let difference =
            tomorrow - now;


        if (difference < 0)
            difference = 0;


        const hours =
            Math.floor(
                difference / 3600000
            );


        const minutes =
            Math.floor(
                (difference % 3600000)
                / 60000
            );


        const seconds =
            Math.floor(
                (difference % 60000)
                / 1000
            );


        const formatted =
            `${String(hours).padStart(2, "0")}:` +
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;


        timer.textContent =
            formatted;


        timer.dataset.remaining =
            difference;

    }


    updateTimer();


    setInterval(
        updateTimer,
        1000
    );

}


/* =========================================================
   CONTEST SYSTEM
========================================================= */

function setupContestCards() {

    const buttons =
        $$(
            ".contest-btn, .register-contest, [data-contest]"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();


                const card =
                    button.closest(
                        ".contest-card, [data-contest-id]"
                    );


                const id =
                    card?.dataset.contestId ||
                    button.dataset.contest ||
                    slugify(
                        card?.querySelector(
                            "h3, h2"
                        )?.textContent ||
                        "contest"
                    );


                const title =
                    card?.querySelector(
                        "h3, h2"
                    )?.textContent
                    ?.trim() ||
                    "Community Contest";


                toggleContest(
                    id,
                    title,
                    button
                );

            }
        );

    });

}


function toggleContest(
    id,
    title,
    button
) {

    const index =
        state.registeredContests
            .indexOf(id);


    if (index === -1) {

        state.registeredContests.push(id);

        button.classList.add("registered");

        button.textContent =
            "Registered ✓";


        showToast(
            `You're registered for ${title}! 🏆`,
            "success"
        );

    }
    else {

        state.registeredContests.splice(
            index,
            1
        );

        button.classList.remove("registered");

        button.textContent =
            "Register";


        showToast(
            "Contest registration cancelled.",
            "success"
        );

    }


    saveState();

}


/* =========================================================
   LEADERBOARD
========================================================= */

function setupLeaderboard() {

    const tabs =
        $$(".leaderboard-tab, [data-leaderboard]");


    tabs.forEach(tab => {

        tab.addEventListener(
            "click",
            () => {

                tabs.forEach(item =>
                    item.classList.remove("active")
                );


                tab.classList.add("active");


                const mode =
                    tab.dataset.leaderboard ||
                    tab.textContent
                        .trim()
                        .toLowerCase();


                switchLeaderboard(
                    mode
                );

            }
        );

    });

}


function switchLeaderboard(mode) {

    const rows =
        $$(".leaderboard-row");


    rows.forEach((row, index) => {

        row.style.opacity = "0";

        row.style.transform =
            "translateY(8px)";


        setTimeout(() => {

            row.style.opacity = "1";

            row.style.transform =
                "translateY(0)";

        }, index * 70);

    });


    showToast(
        `Showing ${mode} leaderboard.`,
        "success"
    );

}


/* =========================================================
   STREAK SYSTEM
========================================================= */

function updateStreak() {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    if (!state.lastVisit) {

        state.lastVisit =
            today;

        saveState();

        return;

    }


    if (state.lastVisit === today)
        return;


    const previous =
        new Date(
            state.lastVisit
        );


    const current =
        new Date(today);


    const difference =
        Math.floor(
            (
                current -
                previous
            ) / 86400000
        );


    if (difference === 1) {

        state.streak++;

        showToast(
            `🔥 ${state.streak}-day streak! Keep going!`,
            "xp"
        );

    }
    else if (difference > 1) {

        state.streak = 1;

        showToast(
            "New streak started. Let's build it again! 🌱",
            "success"
        );

    }


    state.lastVisit =
        today;


    saveState();

}


/* =========================================================
   COMPLETE CHALLENGE
========================================================= */

function completeChallenge(
    challengeId,
    xp = 50
) {

    if (
        state.completedChallenges
            .includes(challengeId)
    ) {

        showToast(
            "You've already completed this challenge.",
            "error"
        );

        return;

    }


    state.completedChallenges.push(
        challengeId
    );


    state.completed++;

    state.xp += xp;

    state.points += xp;


    saveState();

    updateUserStats();

    showXPAnimation(xp);

    showToast(
        `Challenge completed! +${xp} XP ⭐`,
        "xp"
    );


    triggerConfetti();

}


/* =========================================================
   XP ANIMATION
========================================================= */

function showXPAnimation(xp) {

    const element =
        document.createElement("div");


    element.className =
        "floating-xp";


    element.textContent =
        `+${xp} XP`;


    document.body.appendChild(
        element
    );


    setTimeout(() => {

        element.remove();

    }, 1600);

}


/* =========================================================
   CONFETTI
========================================================= */

function triggerConfetti() {

    const container =
        document.createElement("div");


    container.className =
        "challenge-confetti";


    for (
        let i = 0;
        i < 45;
        i++
    ) {

        const piece =
            document.createElement("span");


        piece.style.left =
            Math.random() * 100 + "%";


        piece.style.animationDelay =
            Math.random() * .7 + "s";


        piece.style.setProperty(
            "--rotation",
            Math.random() * 360 + "deg"
        );


        container.appendChild(
            piece
        );

    }


    document.body.appendChild(
        container
    );


    setTimeout(() => {

        container.remove();

    }, 2200);

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

function setupScrollReveal() {

    const elements =
        $$(
            ".challenge-card, " +
            ".contest-card, " +
            ".leaderboard-card, " +
            ".daily-challenge, " +
            ".section-heading"
        );


    if (!elements.length)
        return;


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: .12
            }
        );


    elements.forEach(
        element => {

            element.classList.add(
                "challenge-reveal"
            );

            observer.observe(
                element
            );

        }
    );

}


/* =========================================================
   NUMBER ANIMATION
========================================================= */

function animateNumbers() {

    const elements =
        $$("[data-count]");


    elements.forEach(
        element => {

            const target =
                Number(
                    element.dataset.count
                );


            if (
                !Number.isFinite(target)
            )
                return;


            let current = 0;


            const increment =
                Math.max(
                    1,
                    Math.ceil(
                        target / 45
                    )
                );


            const interval =
                setInterval(() => {

                    current += increment;


                    if (
                        current >= target
                    ) {

                        current =
                            target;

                        clearInterval(
                            interval
                        );

                    }


                    element.textContent =
                        current.toLocaleString();

                }, 20);

        }
    );

}


/* =========================================================
   NAVIGATION
========================================================= */

function setupNavigation() {

    const links =
        $$(
            "[data-page], " +
            ".challenge-navigation a"
        );


    links.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const target =
                    link.dataset.page;


                if (!target)
                    return;


                event.preventDefault();

                window.location.href =
                    target;

            }
        );

    });

}


/* =========================================================
   KEYBOARD SHORTCUTS
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "/" &&
            !["INPUT", "TEXTAREA"].includes(
                document.activeElement.tagName
            )
        ) {

            event.preventDefault();


            const search =
                $("#challengeSearch") ||
                $('input[type="search"]');


            search?.focus();

        }


        if (
            event.key === "Escape"
        ) {

            document.activeElement?.blur();

        }

    }
);


/* =========================================================
   UTILITY
========================================================= */

function slugify(text) {

    return text
        .toLowerCase()
        .trim()
        .replace(
            /[^a-z0-9]+/g,
            "-"
        )
        .replace(
            /^-+|-+$/g,
            ""
        );

}


/* =========================================================
   GLOBAL API
   Useful for individual challenge pages
========================================================= */

window.SkillSwapChallenges = {

    getState() {

        return {
            ...state
        };

    },


    save() {

        saveState();

    },


    completeChallenge(
        id,
        xp
    ) {

        completeChallenge(
            id,
            xp
        );

    },


    addXP(amount) {

        state.xp += Number(amount) || 0;

        state.points += Number(amount) || 0;

        saveState();

        updateUserStats();

        showXPAnimation(
            Number(amount) || 0
        );

    },


    getXP() {

        return state.xp;

    },


    getStreak() {

        return state.streak;

    },


    isCompleted(id) {

        return state.completedChallenges
            .includes(id);

    },


    isSaved(id) {

        return state.savedChallenges
            .includes(id);

    }

};


/* =========================================================
   PAGE EXIT SAVE
========================================================= */

window.addEventListener(
    "beforeunload",
    () => {

        saveState();

    }
);
