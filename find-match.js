/* =========================================================
   SKILLSWAP — FIND MATCH ENGINE
========================================================= */


/* =========================================================
   DEMO COMMUNITY DATABASE
========================================================= */

const skillUsers = [

    {
        id: 1,
        name: "Gowri",
        role: "Python Developer",
        avatar: "G",
        avatarClass: "avatar-green",

        teaches: [
            "Python",
            "DSA",
            "Problem Solving"
        ],

        wants: [
            "JavaScript",
            "React"
        ],

        level: "Advanced",
        rating: 4.9,
        reviews: 42,

        mentor: true,
        beginnerFriendly: true,

        online: true,

        bio:
            "I enjoy helping beginners understand programming through simple practical examples.",

        sessions: "Free beginner guidance"
    },


    {
        id: 2,
        name: "Ashok",
        role: "Full Stack Developer",
        avatar: "A",
        avatarClass: "avatar-purple",

        teaches: [
            "React",
            "Node.js",
            "JavaScript",
            "Full Stack"
        ],

        wants: [
            "UI/UX",
            "Figma"
        ],

        level: "Advanced",
        rating: 4.8,
        reviews: 37,

        mentor: false,
        beginnerFriendly: true,

        online: true,

        bio:
            "Full-stack developer interested in building scalable products and learning great design.",

        sessions: "Skill exchange"
    },


    {
        id: 3,
        name: "Manasa",
        role: "Frontend Developer",
        avatar: "M",
        avatarClass: "avatar-orange",

        teaches: [
            "HTML",
            "CSS",
            "JavaScript",
            "UI/UX"
        ],

        wants: [
            "Python",
            "DSA"
        ],

        level: "Intermediate",
        rating: 4.9,
        reviews: 31,

        mentor: true,
        beginnerFriendly: true,

        online: true,

        bio:
            "Frontend developer who loves UI, JavaScript and helping people get started.",

        sessions: "Free beginner guidance"
    },


    {
        id: 4,
        name: "santosh",
        role: "DSA Enthusiast",
        avatar: "S",
        avatarClass: "avatar-blue",

        teaches: [
            "DSA",
            "Java",
            "Problem Solving"
        ],

        wants: [
            "Python",
            "Web Development"
        ],

        level: "Intermediate",
        rating: 4.7,
        reviews: 26,

        mentor: false,
        beginnerFriendly: true,

        online: false,

        bio:
            "Preparing for technical interviews and interested in exchanging problem-solving knowledge.",

        sessions: "Skill exchange"
    },


    {
        id: 5,
        name: "Kishore",
        role: "UI/UX Designer",
        avatar: "K",
        avatarClass: "avatar-purple",

        teaches: [
            "UI/UX",
            "Figma",
            "Design"
        ],

        wants: [
            "React",
            "JavaScript"
        ],

        level: "Advanced",
        rating: 4.9,
        reviews: 51,

        mentor: true,
        beginnerFriendly: true,

        online: true,

        bio:
            "Designer focused on creating simple and useful digital experiences.",

        sessions: "Free design mentorship"
    },


    {
        id: 6,
        name: "Satya",
        role: "Communication Coach",
        avatar: "S",
        avatarClass: "avatar-green",

        teaches: [
            "Communication",
            "English",
            "Presentation"
        ],

        wants: [
            "DSA",
            "Programming"
        ],

        level: "Advanced",
        rating: 4.8,
        reviews: 29,

        mentor: true,
        beginnerFriendly: true,

        online: true,

        bio:
            "Helping learners become confident speakers and presenters.",

        sessions: "Free beginner mentorship"
    }

];


/* =========================================================
   STATE
========================================================= */

let currentPurpose = "exchange";

let currentResults = [];

let sortDescending = true;


/* =========================================================
   DOM
========================================================= */

const teachInput =
    document.getElementById("teachInput");

const learnInput =
    document.getElementById("learnInput");

const teachBox =
    document.getElementById("teachBox");

const teachSuggestions =
    document.getElementById("teachSuggestions");

const learnSuggestions =
    document.getElementById("learnSuggestions");

const findButton =
    document.getElementById("findButton");

const resultsSection =
    document.getElementById("resultsSection");

const resultsGrid =
    document.getElementById("resultsGrid");

const matchingLoader =
    document.getElementById("matchingLoader");

const noResult =
    document.getElementById("noResult");

const profileModal =
    document.getElementById("profileModal");

const modalContent =
    document.getElementById("modalContent");

const matchToast =
    document.getElementById("matchToast");


/* =========================================================
   INITIAL STATS
========================================================= */

document.getElementById("availablePeople").textContent =
    skillUsers.length;

const allSkills = new Set();

skillUsers.forEach(user => {

    user.teaches.forEach(skill =>
        allSkills.add(skill)
    );

    user.wants.forEach(skill =>
        allSkills.add(skill)
    );

});

document.getElementById("availableSkills").textContent =
    allSkills.size;


/* =========================================================
   NORMALIZE TEXT
========================================================= */

function normalize(value) {

    return value
        .toLowerCase()
        .trim();

}


/* =========================================================
   SKILL MATCH
========================================================= */

function skillMatches(userSkill, searchedSkill) {

    if (!searchedSkill) {
        return false;
    }

    const a = normalize(userSkill);
    const b = normalize(searchedSkill);

    return (
        a === b ||
        a.includes(b) ||
        b.includes(a)
    );

}


/* =========================================================
   PURPOSE SELECTION
========================================================= */

document
    .querySelectorAll(".purpose-card")
    .forEach(card => {

        card.addEventListener("click", () => {

            document
                .querySelectorAll(".purpose-card")
                .forEach(item =>
                    item.classList.remove("active")
                );

            card.classList.add("active");

            currentPurpose =
                card.dataset.purpose;


            if (currentPurpose === "beginner") {

                teachBox.style.opacity = ".55";

                teachInput.value = "";

                teachInput.disabled = true;

                teachInput.placeholder =
                    "Not required — you're starting from zero";

            } else {

                teachBox.style.opacity = "1";

                teachInput.disabled = false;

                teachInput.placeholder =
                    "Example: JavaScript";

            }

        });

    });


/* =========================================================
   SKILL SUGGESTIONS
========================================================= */

const skillList =
    [...allSkills].sort();


function showSuggestions(input, box) {

    const value =
        normalize(input.value);

    const filtered =
        skillList
            .filter(skill =>
                !value ||
                normalize(skill).includes(value)
            )
            .slice(0, 6);


    if (!filtered.length) {

        box.classList.remove("show");

        return;
    }


    box.innerHTML = filtered
        .map(skill => `

            <button
                type="button"
                class="suggestion-item"
                data-value="${skill}"
            >

                <i class="fa-solid fa-sparkles"></i>

                <span>
                    ${skill}
                </span>

            </button>

        `)
        .join("");


    box.classList.add("show");


    box.querySelectorAll(".suggestion-item")
        .forEach(item => {

            item.addEventListener("click", () => {

                input.value =
                    item.dataset.value;

                box.classList.remove("show");

                updateInputState(input);

            });

        });

}


teachInput.addEventListener("input", () => {

    showSuggestions(
        teachInput,
        teachSuggestions
    );

    updateInputState(teachInput);

});


learnInput.addEventListener("input", () => {

    showSuggestions(
        learnInput,
        learnSuggestions
    );

    updateInputState(learnInput);

});


teachInput.addEventListener("focus", () => {

    showSuggestions(
        teachInput,
        teachSuggestions
    );

});


learnInput.addEventListener("focus", () => {

    showSuggestions(
        learnInput,
        learnSuggestions
    );

});


document.addEventListener("click", event => {

    if (
        !event.target.closest(".skill-input-box")
    ) {

        teachSuggestions.classList.remove("show");

        learnSuggestions.classList.remove("show");

    }

});


/* =========================================================
   INPUT STATE
========================================================= */

function updateInputState(input) {

    const wrapper =
        input.closest(".input-area");

    if (!wrapper) return;

    if (input.value.trim()) {

        wrapper.classList.add("has-value");

    } else {

        wrapper.classList.remove("has-value");

    }

}


/* =========================================================
   CLEAR INPUT
========================================================= */

document
    .getElementById("clearTeach")
    .addEventListener("click", () => {

        teachInput.value = "";

        updateInputState(teachInput);

        teachInput.focus();

    });


document
    .getElementById("clearLearn")
    .addEventListener("click", () => {

        learnInput.value = "";

        updateInputState(learnInput);

        learnInput.focus();

    });


/* =========================================================
   SWAP SKILLS
========================================================= */

document
    .getElementById("swapSkills")
    .addEventListener("click", () => {

        if (teachInput.disabled) return;

        const temp =
            teachInput.value;

        teachInput.value =
            learnInput.value;

        learnInput.value =
            temp;

        updateInputState(teachInput);

        updateInputState(learnInput);

    });


/* =========================================================
   QUICK SKILLS
========================================================= */

document
    .querySelectorAll(".quick-skills button")
    .forEach(button => {

        button.addEventListener("click", () => {

            learnInput.value =
                button.dataset.skill;

            updateInputState(learnInput);

            learnInput.focus();

        });

    });


/* =========================================================
   MATCH SCORE ENGINE
========================================================= */

function calculateScore(
    user,
    teachSkill,
    learnSkill
) {

    let score = 0;

    const teachesWantedSkill =
        user.teaches.some(skill =>
            skillMatches(skill, learnSkill)
        );


    if (teachesWantedSkill) {

        score += 55;

    }


    if (
        teachSkill &&
        user.wants.some(skill =>
            skillMatches(skill, teachSkill)
        )
    ) {

        score += 30;

    }


    if (user.mentor) {

        score += 5;

    }


    if (user.beginnerFriendly) {

        score += 4;

    }


    if (user.online) {

        score += 3;

    }


    score += Math.round(
        user.rating
    );


    return Math.min(score, 99);

}


/* =========================================================
   FIND MATCHES
========================================================= */

function findMatches() {

    const teachSkill =
        teachInput.value.trim();

    const learnSkill =
        learnInput.value.trim();


    if (!learnSkill) {

        showToast(
            "Learning goal required",
            "Tell us what skill you want to learn."
        );

        learnInput.focus();

        return;

    }


    const matches =
        skillUsers
            .map(user => {

                const score =
                    calculateScore(
                        user,
                        teachSkill,
                        learnSkill
                    );


                const teachesWanted =
                    user.teaches.some(skill =>
                        skillMatches(
                            skill,
                            learnSkill
                        )
                    );


                const wantsYourSkill =
                    teachSkill &&
                    user.wants.some(skill =>
                        skillMatches(
                            skill,
                            teachSkill
                        )
                    );


                return {
                    ...user,
                    score,
                    teachesWanted,
                    wantsYourSkill
                };

            })
            .filter(user => {

                if (currentPurpose === "beginner") {

                    return (
                        user.teachesWanted &&
                        user.mentor
                    );

                }


                if (currentPurpose === "learn") {

                    return user.teachesWanted;

                }


                return (
                    user.teachesWanted &&
                    (
                        user.wantsYourSkill ||
                        !teachSkill
                    )
                );

            })
            .sort(
                (a,b) =>
                    b.score - a.score
            );


    currentResults = matches;

    renderResults(
        matches,
        teachSkill,
        learnSkill
    );

}


/* =========================================================
   FIND BUTTON
========================================================= */

findButton.addEventListener(
    "click",
    () => {

        matchingLoader.classList.add("show");

        resultsSection.classList.remove("show");

        noResult.classList.remove("show");


        const steps =
            document.querySelectorAll(".loader-step");

        const loaderMessage =
            document.getElementById("loaderMessage");


        steps.forEach(step =>
            step.classList.remove("active")
        );

        steps[0].classList.add("active");


        setTimeout(() => {

            loaderMessage.textContent =
                "Comparing your learning goal with community skills.";

            steps[0].classList.remove("active");

            steps[1].classList.add("active");

        }, 650);


        setTimeout(() => {

            loaderMessage.textContent =
                "Finding people with complementary goals.";

            steps[1].classList.remove("active");

            steps[2].classList.add("active");

        }, 1300);


        setTimeout(() => {

            matchingLoader.classList.remove("show");

            findMatches();

        }, 2000);

    }
);


/* =========================================================
   RENDER RESULTS
========================================================= */

function renderResults(
    matches,
    teachSkill,
    learnSkill
) {

    resultsGrid.innerHTML = "";

    resultsSection.classList.add("show");


    if (!matches.length) {

        noResult.classList.add("show");

        document.getElementById("matchCount")
            .textContent = "0";

        document.getElementById("bestScore")
            .textContent = "0%";

        document.getElementById("mentorCount")
            .textContent = "0";

        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        return;

    }


    noResult.classList.remove("show");


    const mentorTotal =
        matches.filter(user =>
            user.mentor
        ).length;


    document.getElementById("matchCount")
        .textContent =
        matches.length;


    document.getElementById("bestScore")
        .textContent =
        matches[0].score + "%";


    document.getElementById("mentorCount")
        .textContent =
        mentorTotal;


    if (currentPurpose === "beginner") {

        document.getElementById("resultHeading")
            .textContent =
            "Mentors who can help you begin";


        document.getElementById("resultSubheading")
            .textContent =
            `We found people who can guide you in ${learnSkill}.`;

    }

    else if (currentPurpose === "learn") {

        document.getElementById("resultHeading")
            .textContent =
            `People who can teach you ${learnSkill}`;

        document.getElementById("resultSubheading")
            .textContent =
            "Choose someone whose teaching style and goals fit you.";

    }

    else {

        document.getElementById("resultHeading")
            .textContent =
            "Your strongest skill matches";

        document.getElementById("resultSubheading")
            .textContent =
            `People who can teach ${learnSkill} and may value what you know.`;

    }


    matches.forEach(
        (user,index) => {

            resultsGrid.appendChild(
                createMatchCard(
                    user,
                    teachSkill,
                    learnSkill,
                    index === 0
                )
            );

        }
    );


    resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================================
   CREATE CARD
========================================================= */

function createMatchCard(
    user,
    teachSkill,
    learnSkill,
    isBest
) {

    const card =
        document.createElement("article");


    card.className =
        "match-card" +
        (
            user.mentor
                ? " mentor-result-card"
                : ""
        );


    let skillConnection = "";

    if (teachSkill) {

        skillConnection = `

            <div class="skill-match-area">

                <div class="skill-side">

                    <small>
                        YOU OFFER
                    </small>

                    <strong>
                        ${teachSkill}
                    </strong>

                </div>


                <div class="skill-exchange-icon">
                    <i class="fa-solid fa-arrows-left-right"></i>
                </div>


                <div class="skill-side">

                    <small>
                        THEY OFFER
                    </small>

                    <strong>
                        ${learnSkill}
                    </strong>

                </div>

            </div>

        `;

    } else {

        skillConnection = `

            <div class="skill-side">

                <small>
                    LEARNING GOAL
                </small>

                <strong>
                    ${learnSkill}
                </strong>

            </div>

        `;

    }


    const bestBadge =
        isBest
            ? `<div class="best-match-badge">
                    <i class="fa-solid fa-crown"></i>
                    BEST MATCH
               </div>`
            : "";


    const mentorBadge =
        user.mentor
            ? `<div class="mentor-badge">
                    <i class="fa-solid fa-seedling"></i>
                    MENTOR
               </div>`
            : "";


    card.innerHTML = `

        ${bestBadge}
        ${mentorBadge}


        <div class="user-header">

            <div class="user-avatar ${user.avatarClass}">
                ${user.avatar}
            </div>


            <div class="user-info">

                <h3>
                    ${user.name}
                </h3>

                <p>
                    ${user.role}
                </p>

                ${
                    user.online
                        ? `<span class="online-status">
                                Available now
                           </span>`
                        : `<span class="online-status"
                                style="color:#969bab">
                                Available later
                           </span>`
                }

            </div>

        </div>


        <div class="compatibility">

            <div class="compatibility-top">

                <span>
                    Compatibility
                </span>

                <strong>
                    ${user.score}%
                </strong>

            </div>


            <div class="progress-bar">

                <div
                    class="progress-value"
                    style="width:${user.score}%"
                ></div>

            </div>

        </div>


        ${skillConnection}


        <div class="tag-list">

            ${user.teaches
                .slice(0,4)
                .map(skill =>
                    `<span class="skill-tag">
                        ${skill}
                     </span>`
                )
                .join("")
            }

        </div>


        <div class="user-rating">

            <div class="rating">

                ★ ${user.rating}

                <span>
                    (${user.reviews} reviews)
                </span>

            </div>


            <span class="skill-tag">
                ${user.level}
            </span>

        </div>


        <div class="card-actions">

            <button
                class="view-profile"
                data-id="${user.id}"
            >
                View Profile
            </button>


            <button
                class="connect-button"
                data-connect="${user.id}"
            >
                ${
                    user.mentor
                        ? "Request Guidance"
                        : "Send Skill Request"
                }
            </button>

        </div>

    `;


    card
        .querySelector(".view-profile")
        .addEventListener(
            "click",
            () => openProfile(user)
        );


    card
        .querySelector(".connect-button")
        .addEventListener(
            "click",
            () => {

                if (user.mentor) {

                    showToast(
                        "Mentorship request ready",
                        `You can request guidance from ${user.name}.`
                    );

                } else {

                    showToast(
                        "Skill request sent",
                        `${user.name} is now on your connection list.`
                    );

                }

            }
        );


    return card;

}


/* =========================================================
   PROFILE MODAL
========================================================= */

function openProfile(user) {

    modalContent.innerHTML = `

        <div class="modal-profile-head">

            <div class="modal-avatar">
                ${user.avatar}
            </div>

            <h2>
                ${user.name}
            </h2>

            <p>
                ${user.role}
            </p>

        </div>


        <div class="modal-info-grid">

            <div class="modal-info">

                <small>
                    EXPERIENCE
                </small>

                <strong>
                    ${user.level}
                </strong>

            </div>


            <div class="modal-info">

                <small>
                    RATING
                </small>

                <strong>
                    ★ ${user.rating}
                </strong>

            </div>


            <div class="modal-info">

                <small>
                    REVIEWS
                </small>

                <strong>
                    ${user.reviews}
                </strong>

            </div>


            <div class="modal-info">

                <small>
                    SUPPORT
                </small>

                <strong>
                    ${user.sessions}
                </strong>

            </div>

        </div>


        <div class="modal-skills">

            <h4>
                Skills they can share
            </h4>


            <div class="modal-skill-list">

                ${user.teaches
                    .map(skill =>
                        `<span>${skill}</span>`
                    )
                    .join("")
                }

            </div>

        </div>


        <div class="modal-skills">

            <h4>
                They want to learn
            </h4>


            <div class="modal-skill-list">

                ${user.wants
                    .map(skill =>
                        `<span>${skill}</span>`
                    )
                    .join("")
                }

            </div>

        </div>


        <div class="modal-skills">

            <h4>
                About
            </h4>

            <p style="
                margin-top:8px;
                color:#7f8697;
                font-size:10px;
                line-height:1.7;
            ">
                ${user.bio}
            </p>

        </div>


        <button
            style="
                width:100%;
                margin-top:22px;
                height:42px;
                border:0;
                border-radius:10px;
                background:#6256df;
                color:white;
                font-size:10px;
                font-weight:800;
                cursor:pointer;
            "
            onclick="connectFromModal(${user.id})"
        >
            ${
                user.mentor
                    ? "Request Mentorship"
                    : "Send Skill Exchange Request"
            }
        </button>

    `;


    profileModal.classList.add("show");

}


function connectFromModal(id) {

    const user =
        skillUsers.find(
            person => person.id === id
        );

    if (!user) return;


    profileModal.classList.remove("show");


    showToast(
        user.mentor
            ? "Mentorship request started"
            : "Skill exchange started",
        `Your next step with ${user.name} is ready.`
    );

}


/* =========================================================
   CLOSE MODAL
========================================================= */

document
    .getElementById("closeModal")
    .addEventListener(
        "click",
        () => {

            profileModal.classList.remove("show");

        }
    );


profileModal.addEventListener(
    "click",
    event => {

        if (
            event.target === profileModal
        ) {

            profileModal.classList.remove("show");

        }

    }
);


/* =========================================================
   SORT
========================================================= */

document
    .getElementById("sortButton")
    .addEventListener(
        "click",
        () => {

            if (!currentResults.length) return;

            sortDescending =
                !sortDescending;


            currentResults.sort(
                (a,b) =>
                    sortDescending
                        ? b.score - a.score
                        : a.score - b.score
            );


            const teachSkill =
                teachInput.value.trim();

            const learnSkill =
                learnInput.value.trim();


            renderResults(
                currentResults,
                teachSkill,
                learnSkill
            );


            document
                .getElementById("sortButton")
                .innerHTML =
                    sortDescending
                        ? `<i class="fa-solid fa-sliders"></i> Best Match`
                        : `<i class="fa-solid fa-arrow-down-1-9"></i> Lowest Match`;

        }
    );


/* =========================================================
   FALLBACK — BROADER SEARCH
========================================================= */

document
    .getElementById("broaderSearch")
    .addEventListener(
        "click",
        () => {

            showToast(
                "Broader search activated",
                "We're looking beyond your immediate matches."
            );

        }
    );


/* =========================================================
   FALLBACK — RELATED SKILLS
========================================================= */

document
    .getElementById("relatedSkills")
    .addEventListener(
        "click",
        () => {

            const related =
                getRelatedSkill(
                    learnInput.value
                );


            if (related) {

                learnInput.value =
                    related;

                updateInputState(
                    learnInput
                );

                showToast(
                    "Related skill suggested",
                    `Try searching for ${related}.`
                );

            } else {

                showToast(
                    "Explore the community",
                    "Try one of the popular skills above."
                );

            }

        }
    );


function getRelatedSkill(skill) {

    const relations = {

        python: "DSA",
        javascript: "React",
        react: "JavaScript",
        dsa: "Problem Solving",
        uiux: "Figma",
        "ui/ux": "Figma",
        communication: "English",
        english: "Communication"

    };


    return relations[
        normalize(skill)
    ];

}


/* =========================================================
   NOTIFICATION
========================================================= */

document
    .getElementById("notifyMatch")
    .addEventListener(
        "click",
        () => {

            showToast(
                "Match alert enabled",
                "We'll remember that you're looking for this skill."
            );

        }
    );


/* =========================================================
   TOAST
========================================================= */

let toastTimer;


function showToast(
    title,
    message
) {

    document.getElementById("toastTitle")
        .textContent = title;

    document.getElementById("toastMessage")
        .textContent = message;


    matchToast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            matchToast.classList.remove("show");

        }, 3500);

}


/* =========================================================
   KEYBOARD SUPPORT
========================================================= */

learnInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            event.preventDefault();

            findButton.click();

        }

    }
);


/* =========================================================
   PAGE ENTRY ANIMATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        document
            .querySelectorAll(
                ".purpose-card, .search-card"
            )
            .forEach(
                (element,index) => {

                    element.style.opacity = "0";

                    element.style.transform =
                        "translateY(15px)";


                    setTimeout(() => {

                        element.style.transition =
                            "opacity .5s ease, transform .5s ease";

                        element.style.opacity = "1";

                        element.style.transform =
                            "translateY(0)";

                    }, index * 100);

                }
            );

    }
);
