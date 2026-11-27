/* =====================================================
   SKILLSWAP EXPLORE — JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const mobileMenu =
    document.getElementById("mobileMenu");

const mobileNav =
    document.getElementById("mobileNav");


if (mobileMenu && mobileNav) {

    mobileMenu.addEventListener(
        "click",
        () => {

            mobileNav.classList.toggle("show");

        }
    );

}


/* =====================================================
   SEARCH ELEMENTS
===================================================== */

const searchInput =
    document.getElementById("skillSearch");

const clearSearch =
    document.getElementById("clearSearch");

const searchButton =
    document.getElementById("searchButton");

const suggestions =
    document.querySelectorAll(
        ".search-suggestions button"
    );

const skillCards =
    document.querySelectorAll(
        ".skill-card"
    );

const noResults =
    document.getElementById("noResults");


/* =====================================================
   FILTER STATE
===================================================== */

let selectedCategory = "all";

let selectedLevel = "all";

let mentorOnly = false;


/* =====================================================
   APPLY FILTERS
===================================================== */

function applyFilters() {

    const query =
        searchInput.value
            .trim()
            .toLowerCase();


    let visibleCount = 0;


    skillCards.forEach(card => {

        const name =
            card.dataset.name
                .toLowerCase();

        const category =
            card.dataset.category;

        const levels =
            card.dataset.level
                .split(" ");

        const hasMentor =
            card.dataset.mentor === "true";


        const matchesSearch =
            !query ||
            name.includes(query);


        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;


        const matchesLevel =
            selectedLevel === "all" ||
            levels.includes(selectedLevel);


        const matchesMentor =
            !mentorOnly ||
            hasMentor;


        const shouldShow =
            matchesSearch &&
            matchesCategory &&
            matchesLevel &&
            matchesMentor;


        if (shouldShow) {

            card.style.display = "flex";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleCount === 0) {

        noResults.classList.add("show");

    } else {

        noResults.classList.remove("show");

    }


    if (clearSearch) {

        clearSearch.style.display =
            query ? "block" : "none";

    }

}


/* =====================================================
   SEARCH INPUT
===================================================== */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        applyFilters
    );

}


/* =====================================================
   SEARCH BUTTON
===================================================== */

if (searchButton) {

    searchButton.addEventListener(
        "click",
        () => {

            applyFilters();

            if (searchInput.value.trim()) {

                showToast(
                    "Search updated",
                    `Showing results for "${searchInput.value.trim()}".`
                );

            }

        }
    );

}


/* =====================================================
   CLEAR SEARCH
===================================================== */

if (clearSearch) {

    clearSearch.addEventListener(
        "click",
        () => {

            searchInput.value = "";

            applyFilters();

            searchInput.focus();

        }
    );

}


/* =====================================================
   SEARCH SUGGESTIONS
===================================================== */

suggestions.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            searchInput.value =
                button.dataset.search;

            applyFilters();

        }
    );

});


/* =====================================================
   CATEGORY FILTER
===================================================== */

const categoryButtons =
    document.querySelectorAll(
        ".category-filter"
    );


categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            categoryButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            selectedCategory =
                button.dataset.category;


            applyFilters();

        }
    );

});


/* =====================================================
   LEVEL FILTER
===================================================== */

const levelButtons =
    document.querySelectorAll(
        ".level-btn"
    );


levelButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            levelButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            selectedLevel =
                button.dataset.level;


            applyFilters();

        }
    );

});


/* =====================================================
   MENTOR FILTER
===================================================== */

const mentorAvailable =
    document.getElementById(
        "mentorAvailable"
    );


if (mentorAvailable) {

    mentorAvailable.addEventListener(
        "change",
        () => {

            mentorOnly =
                mentorAvailable.checked;

            applyFilters();

        }
    );

}


/* =====================================================
   FAVORITES
===================================================== */

const favoriteButtons =
    document.querySelectorAll(
        ".favorite-btn"
    );


favoriteButtons.forEach(button => {

    button.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            button.classList.toggle(
                "liked"
            );


            const icon =
                button.querySelector("i");


            if (
                button.classList.contains(
                    "liked"
                )
            ) {

                icon.classList.remove(
                    "fa-regular"
                );

                icon.classList.add(
                    "fa-solid"
                );

                showToast(
                    "Added to favorites",
                    "You can find this skill in your saved skills."
                );

            } else {

                icon.classList.remove(
                    "fa-solid"
                );

                icon.classList.add(
                    "fa-regular"
                );

            }

        }
    );

});


/* =====================================================
   RESET FILTERS
===================================================== */

function resetFilters() {

    searchInput.value = "";

    selectedCategory = "all";

    selectedLevel = "all";

    mentorOnly = false;


    if (mentorAvailable) {

        mentorAvailable.checked = false;

    }


    categoryButtons.forEach(button => {

        button.classList.remove("active");

    });


    document
        .querySelector(
            '[data-category="all"]'
        )
        ?.classList.add("active");


    levelButtons.forEach(button => {

        button.classList.remove("active");

    });


    document
        .querySelector(
            '[data-level="all"]'
        )
        ?.classList.add("active");


    applyFilters();

}


document
    .getElementById("resetFilters")
    ?.addEventListener(
        "click",
        resetFilters
    );


document
    .getElementById("noResultReset")
    ?.addEventListener(
        "click",
        resetFilters
    );


/* =====================================================
   BEGINNER FILTER
===================================================== */

const beginnerOnlyBtn =
    document.getElementById(
        "beginnerOnlyBtn"
    );


if (beginnerOnlyBtn) {

    beginnerOnlyBtn.addEventListener(
        "click",
        () => {

            selectedLevel =
                "beginner";


            levelButtons.forEach(button => {

                button.classList.remove(
                    "active"
                );

            });


            document
                .querySelector(
                    '[data-level="beginner"]'
                )
                ?.classList.add("active");


            applyFilters();


            document
                .querySelector(
                    ".skills-grid"
                )
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });


            showToast(
                "Beginner mode activated 🌱",
                "Showing skills you can start from zero."
            );

        }
    );

}


/* =====================================================
   RECOMMENDATIONS
===================================================== */

const recommendButton =
    document.getElementById(
        "recommendButton"
    );


if (recommendButton) {

    recommendButton.addEventListener(
        "click",
        () => {

            resetFilters();


            searchInput.value = "DSA";

            applyFilters();


            document
                .querySelector(
                    ".skills-grid"
                )
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });


            showToast(
                "Recommendation ready ✨",
                "DSA is a great skill to explore next."
            );

        }
    );

}


/* =====================================================
   SKILL MODAL
===================================================== */

const skillModal =
    document.getElementById(
        "skillModal"
    );

const modalClose =
    document.getElementById(
        "modalClose"
    );

const modalTitle =
    document.getElementById(
        "modalTitle"
    );

const modalDescription =
    document.getElementById(
        "modalDescription"
    );

const modalRating =
    document.getElementById(
        "modalRating"
    );

const modalMentors =
    document.getElementById(
        "modalMentors"
    );


const skillDescriptions = {

    "DSA":
        "Build strong problem-solving skills through Data Structures, Algorithms and practical coding challenges.",

    "Python":
        "Start from Python fundamentals and gradually build real-world programming skills.",

    "Web Development":
        "Learn how websites work and build modern responsive web experiences.",

    "UI UX Design":
        "Discover user research, interface design, wireframing and beautiful digital experiences.",

    "Communication":
        "Improve your confidence, speaking ability, presentations and everyday communication.",

    "English Speaking":
        "Practice English conversations and become more comfortable expressing yourself.",

    "Photography":
        "Explore composition, camera techniques, editing and visual storytelling.",

    "Logical Thinking":
        "Strengthen reasoning through puzzles, patterns and structured thinking."
};


/* =====================================================
   OPEN SKILL MODAL
===================================================== */

const skillActionButtons =
    document.querySelectorAll(
        ".skill-action"
    );


skillActionButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const skill =
                button.dataset.skill;

            const card =
                button.closest(
                    ".skill-card"
                );


            modalTitle.textContent =
                skill;


            modalDescription.textContent =
                skillDescriptions[skill] ||
                "Discover people and learning opportunities around this skill.";


            modalRating.textContent =
                card.dataset.rating;


            modalMentors.textContent =
                card.dataset.mentors;


            skillModal.classList.add(
                "show"
            );


            document.body.style.overflow =
                "hidden";

        }
    );

});


/* =====================================================
   CLOSE MODAL
===================================================== */

function closeModal() {

    skillModal.classList.remove(
        "show"
    );

    document.body.style.overflow =
        "";

}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );

}


if (skillModal) {

    skillModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                skillModal
            ) {

                closeModal();

            }

        }
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            skillModal.classList.contains(
                "show"
            )
        ) {

            closeModal();

        }

    }
);


/* =====================================================
   MODAL CONTINUE
===================================================== */

document
    .getElementById("modalContinue")
    ?.addEventListener(
        "click",
        () => {

            closeModal();

            showToast(
                "Match system coming next 🚀",
                "Your skill discovery flow is ready for the next step."
            );

        }
    );


/* =====================================================
   BEGINNER CTA
===================================================== */

document
    .getElementById("startBeginner")
    ?.addEventListener(
        "click",
        () => {

            selectedLevel = "beginner";


            levelButtons.forEach(button => {

                button.classList.remove(
                    "active"
                );

            });


            document
                .querySelector(
                    '[data-level="beginner"]'
                )
                ?.classList.add("active");


            applyFilters();


            document
                .querySelector(
                    ".skills-grid"
                )
                .scrollIntoView({
                    behavior: "smooth"
                });


            showToast(
                "Welcome, beginner 🌱",
                "These skills are suitable for starting from zero."
            );

        }
    );


/* =====================================================
   MENTOR BUTTON
===================================================== */

document
    .getElementById("findMentorBtn")
    ?.addEventListener(
        "click",
        () => {

            showToast(
                "Mentor discovery activated 👨‍🏫",
                "Next you'll be able to find mentors for your selected skill."
            );

        }
    );


/* =====================================================
   SORT
===================================================== */

const sortSkills =
    document.getElementById(
        "sortSkills"
    );

if (sortSkills) {

    sortSkills.addEventListener(
        "change",
        () => {

            const cards =
                [...skillCards];


            const grid =
                document.getElementById(
                    "skillsGrid"
                );


            cards.sort(
                (a, b) => {

                    if (
                        sortSkills.value ===
                        "rating"
                    ) {

                        return (
                            Number(
                                b.dataset.rating
                            ) -
                            Number(
                                a.dataset.rating
                            )
                        );

                    }


                    if (
                        sortSkills.value ===
                        "mentors"
                    ) {

                        return (
                            Number(
                                b.dataset.mentors
                            ) -
                            Number(
                                a.dataset.mentors
                            )
                        );

                    }


                    return (
                        Number(
                            b.dataset.mentors
                        ) -
                        Number(
                            a.dataset.mentors
                        )
                    );

                }
            );


            cards.forEach(card => {

                grid.appendChild(card);

            });

        }
    );

}


/* =====================================================
   TOAST
===================================================== */

let toastTimer;

function showToast(
    title,
    message
) {

    const toast =
        document.getElementById(
            "toast"
        );

    const toastTitle =
        document.getElementById(
            "toastTitle"
        );

    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    toastTitle.textContent =
        title;

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            3200
        );

}


/* =====================================================
   INITIALIZE
===================================================== */

applyFilters();
