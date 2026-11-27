/* =====================================================
   SKILLSWAP FREE MENTORS
   Advanced Frontend Interaction
===================================================== */


/* ================= MENTOR DATA ================= */

const mentors = [

    {
        id: 1,
        name: "Ashok",
        initial: "A",
        role: "Full Stack Developer",
        rating: 4.9,
        experience: 3,
        status: "online",
        availability: "available",
        skills: [
            "Programming",
            "Frontend",
            "React",
            "Node.js"
        ],
        categories: [
            "programming",
            "frontend"
        ],
        description:
            "Helps beginners understand web development from fundamentals to building real projects."
    },

    {
        id: 2,
        name: "Gowri",
        initial: "G",
        role: "Python & DSA Mentor",
        rating: 4.9,
        experience: 3,
        status: "online",
        availability: "available",
        skills: [
            "Python",
            "DSA",
            "Problem Solving"
        ],
        categories: [
            "python",
            "dsa",
            "programming"
        ],
        description:
            "Guides beginners through Python, logical thinking and problem solving step by step."
    },

    {
        id: 3,
        name: "Santosh",
        initial: "S",
        role: "UI / UX Designer",
        rating: 4.8,
        experience: 4,
        status: "offline",
        availability: "available",
        skills: [
            "UI / UX",
            "Figma",
            "Design Thinking"
        ],
        categories: [
            "uiux"
        ],
        description:
            "Helps beginners turn ideas into clean interfaces and understand design fundamentals."
    },

    {
        id: 4,
        name: "Kishore",
        initial: "K",
        role: "Frontend Developer",
        rating: 4.8,
        experience: 2,
        status: "online",
        availability: "available",
        skills: [
            "Frontend",
            "JavaScript",
            "HTML",
            "CSS"
        ],
        categories: [
            "frontend",
            "programming"
        ],
        description:
            "Teaches frontend development through practical examples and small projects."
    },

    {
        id: 5,
        name: "Satya",
        initial: "S",
        role: "Communication Mentor",
        rating: 4.9,
        experience: 4,
        status: "offline",
        availability: "available",
        skills: [
            "Communication",
            "English",
            "Presentation"
        ],
        categories: [
            "communication"
        ],
        description:
            "Helps beginners become more confident in communication, presentations and interviews."
    }

];


/* ================= DOM ================= */

const grid =
    document.getElementById("mentorGrid");

const searchInput =
    document.getElementById("mentorSearch");

const skillFilter =
    document.getElementById("skillFilter");

const availabilityFilter =
    document.getElementById("availabilityFilter");

const sortFilter =
    document.getElementById("sortFilter");

const resultCount =
    document.getElementById("resultCount");

const emptyState =
    document.getElementById("emptyState");

const clearSearch =
    document.getElementById("clearSearch");


/* ================= STATE ================= */

let currentMentors = [...mentors];

let savedMentors =
    JSON.parse(
        localStorage.getItem("skillswap_saved_mentors")
    ) || [];

let requestedMentors =
    JSON.parse(
        localStorage.getItem("skillswap_requested_mentors")
    ) || [];


/* ================= RENDER ================= */

function renderMentors(list) {

    grid.innerHTML = "";

    resultCount.textContent = list.length;

    if (list.length === 0) {

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";


    list.forEach((mentor, index) => {

        const card =
            document.createElement("article");

        card.className = "mentor-card";

        card.style.animationDelay =
            `${index * 80}ms`;


        const saved =
            savedMentors.includes(mentor.id);

        const requested =
            requestedMentors.includes(mentor.id);


        const avatarClass =
            `avatar-${mentor.name.toLowerCase()}`;


        card.innerHTML = `

            <button
                class="save-mentor ${saved ? "saved" : ""}"
                onclick="toggleSave(${mentor.id})"
                title="Save mentor"
            >
                <i class="${
                    saved
                    ? "fa-solid"
                    : "fa-regular"
                } fa-heart"></i>
            </button>


            <div class="mentor-top">

                <div class="mentor-avatar ${avatarClass}">

                    ${mentor.initial}

                    ${
                        mentor.status === "online"
                        ? `<span class="online-indicator"></span>`
                        : ""
                    }

                </div>


                <div class="mentor-name">

                    <h3>
                        ${mentor.name}
                    </h3>

                    <p>
                        ${mentor.role}
                    </p>

                    <div class="mentor-rating">
                        ★ ${mentor.rating}
                    </div>

                </div>

            </div>


            <p class="mentor-description">
                ${mentor.description}
            </p>


            <div class="mentor-skills">

                ${
                    mentor.skills
                    .map(
                        skill =>
                            `<span class="skill-tag">
                                ${skill}
                            </span>`
                    )
                    .join("")
                }

            </div>


            <div class="mentor-meta">

                <div class="meta-box">

                    <i class="fa-solid fa-briefcase"></i>

                    <span>
                        ${mentor.experience}+ years experience
                    </span>

                </div>


                <div class="meta-box">

                    <i class="fa-regular fa-calendar"></i>

                    <span>
                        Available today
                    </span>

                </div>

            </div>


            <div class="mentor-card-actions">

                <button
                    class="view-profile"
                    onclick="openProfile(${mentor.id})"
                >
                    View Profile
                </button>


                <button
                    class="request-mentor"
                    onclick="requestMentorship(${mentor.id})"
                >

                    ${
                        requested
                        ? "Request Sent ✓"
                        : "Request Mentorship"
                    }

                </button>

            </div>

        `;


        grid.appendChild(card);

    });

}


/* ================= FILTER ================= */

function filterMentors() {

    const query =
        searchInput.value
            .trim()
            .toLowerCase();

    const skill =
        skillFilter.value;

    const availability =
        availabilityFilter.value;

    const sort =
        sortFilter.value;


    let filtered =
        mentors.filter(mentor => {

            const matchesSearch =
                !query ||
                mentor.name
                    .toLowerCase()
                    .includes(query) ||

                mentor.role
                    .toLowerCase()
                    .includes(query) ||

                mentor.skills.some(
                    s =>
                        s.toLowerCase()
                            .includes(query)
                );


            const matchesSkill =
                skill === "all" ||
                mentor.categories.includes(skill);


            const matchesAvailability =
                availability === "all" ||
                mentor.status === availability ||
                mentor.availability === availability;


            return (
                matchesSearch &&
                matchesSkill &&
                matchesAvailability
            );

        });


    /* SORT */

    if (sort === "rating") {

        filtered.sort(
            (a,b) =>
                b.rating - a.rating
        );

    }


    if (sort === "experience") {

        filtered.sort(
            (a,b) =>
                b.experience - a.experience
        );

    }


    currentMentors = filtered;

    renderMentors(filtered);


    clearSearch.style.display =
        searchInput.value
        ? "block"
        : "none";

}


/* ================= SEARCH ================= */

searchInput.addEventListener(
    "input",
    filterMentors
);

skillFilter.addEventListener(
    "change",
    filterMentors
);

availabilityFilter.addEventListener(
    "change",
    filterMentors
);

sortFilter.addEventListener(
    "change",
    filterMentors
);


clearSearch.addEventListener(
    "click",
    () => {

        searchInput.value = "";

        filterMentors();

        searchInput.focus();

    }
);


/* ================= SAVE ================= */

function toggleSave(id) {

    if (savedMentors.includes(id)) {

        savedMentors =
            savedMentors.filter(
                mentorId =>
                    mentorId !== id
            );

        showToast(
            "Removed",
            "Mentor removed from your saved list."
        );

    } else {

        savedMentors.push(id);

        showToast(
            "Mentor saved",
            "You can find this mentor again later."
        );

    }


    localStorage.setItem(
        "skillswap_saved_mentors",
        JSON.stringify(savedMentors)
    );


    filterMentors();

}


/* ================= PROFILE ================= */

function openProfile(id) {

    const mentor =
        mentors.find(
            m => m.id === id
        );

    if (!mentor) return;


    document.getElementById(
        "modalAvatar"
    ).textContent =
        mentor.initial;


    document.getElementById(
        "modalName"
    ).textContent =
        mentor.name;


    document.getElementById(
        "modalRole"
    ).textContent =
        mentor.role;


    document.getElementById(
        "modalRating"
    ).textContent =
        `★ ${mentor.rating}`;


    document.getElementById(
        "modalAvailability"
    ).textContent =
        "Available today";


    document.getElementById(
        "modalExperience"
    ).textContent =
        `${mentor.experience}+ years experience`;


    document.getElementById(
        "modalStatus"
    ).textContent =
        mentor.status === "online"
        ? "● Online now"
        : "● Offline";


    const skillContainer =
        document.getElementById(
            "modalSkills"
        );


    skillContainer.innerHTML =
        mentor.skills
            .map(
                skill =>
                    `<span>${skill}</span>`
            )
            .join("");


    const requestButton =
        document.getElementById(
            "modalRequest"
        );


    requestButton.onclick =
        () => requestMentorship(id);


    document
        .getElementById("profileModal")
        .classList.add("active");


    document.body.style.overflow =
        "hidden";

}


/* ================= CLOSE MODAL ================= */

function closeModal() {

    document
        .getElementById("profileModal")
        .classList.remove("active");

    document.body.style.overflow =
        "";

}


document
    .getElementById("profileModal")
    .addEventListener(
        "click",
        event => {

            if (
                event.target.id ===
                "profileModal"
            ) {
                closeModal();
            }

        }
    );


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {
            closeModal();
        }

    }
);


/* ================= REQUEST ================= */

function requestMentorship(id) {

    const mentor =
        mentors.find(
            m => m.id === id
        );

    if (!mentor) return;


    if (
        requestedMentors.includes(id)
    ) {

        showToast(
            "Already requested",
            `Your request to ${mentor.name} is already saved.`
        );

        return;

    }


    requestedMentors.push(id);


    localStorage.setItem(
        "skillswap_requested_mentors",
        JSON.stringify(requestedMentors)
    );


    closeModal();

    showToast(
        "Mentorship request sent",
        `${mentor.name} can now respond to your request.`
    );


    filterMentors();

}


/* ================= RESET ================= */

function resetFilters() {

    searchInput.value = "";

    skillFilter.value = "all";

    availabilityFilter.value = "all";

    sortFilter.value = "recommended";

    filterMentors();

}


/* ================= SEARCH FOCUS ================= */

function focusSearch() {

    const section =
        document.querySelector(
            ".mentor-search-section"
        );

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });


    setTimeout(
        () => searchInput.focus(),
        500
    );

}


/* ================= HOW IT WORKS ================= */

function showHowMentorshipWorks() {

    showToast(
        "How it works",
        "Choose a skill → pick a mentor → send a request → start learning."
    );

}


/* ================= TOAST ================= */

let toastTimer;

function showToast(
    title,
    message
) {

    const toast =
        document.getElementById(
            "toast"
        );

    document.getElementById(
        "toastTitle"
    ).textContent =
        title;

    document.getElementById(
        "toastMessage"
    ).textContent =
        message;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            3500
        );

}


/* ================= INITIAL LOAD ================= */

renderMentors(mentors);


/* ================= INTERSECTION ANIMATION ================= */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                }
            );

        },
        {
            threshold: .15
        }
    );


document
    .querySelectorAll(
        ".why-card, .mentor-cta"
    )
    .forEach(
        element => {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(25px)";

            element.style.transition =
                "opacity .6s ease, transform .6s ease";

            observer.observe(element);

        }
    );
