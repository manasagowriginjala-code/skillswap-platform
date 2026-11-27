/* =====================================================
                    NAVIGATION
===================================================== */

function goHome() {

    window.location.href = "index.html";

}



/* =====================================================
                    COUNTER ANIMATION
===================================================== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target =
        Number(counter.dataset.target);

    let current = 0;

    const increment =
        Math.max(1, Math.ceil(target / 45));

    const updateCounter = () => {

        current += increment;

        if (current >= target) {

            counter.textContent =
                target.toLocaleString();

            return;

        }

        counter.textContent =
            current.toLocaleString();

        requestAnimationFrame(updateCounter);

    };

    updateCounter();

});



/* =====================================================
                    LEVEL ANIMATION
===================================================== */

window.addEventListener("load", () => {

    const level =
        document.getElementById("levelFill");

    setTimeout(() => {

        level.style.transition =
            "width 1.3s cubic-bezier(.22,1,.36,1)";

        level.style.width = "72%";

    }, 300);

});



/* =====================================================
                    PROFILE MODAL
===================================================== */

const modal =
    document.getElementById("profileModal");

const openModal =
    document.getElementById("editProfileBtn");

const closeModal =
    document.getElementById("closeModal");


openModal.addEventListener("click", () => {

    modal.classList.add("show");

});


closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

});


modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});



/* =====================================================
                    PROFILE SAVE
===================================================== */

const profileForm =
    document.getElementById("profileForm");


profileForm.addEventListener("submit", event => {

    event.preventDefault();

    const name =
        document.getElementById("profileName").value;

    const bio =
        document.getElementById("profileBio").value;


    const nameElement =
        document.querySelector(".name-line h2");

    const bioElement =
        document.querySelector(".bio");


    if (name.trim() !== "") {

        nameElement.textContent = name;

    }


    if (bio.trim() !== "") {

        bioElement.textContent = bio;

    }


    modal.classList.remove("show");


    showToast(
        "Profile updated",
        "Your SkillSwap profile has been updated."
    );

});



/* =====================================================
                    TOAST
===================================================== */

function showToast(title, message) {

    const toast =
        document.getElementById("toast");

    document.getElementById("toastTitle")
        .textContent = title;

    document.getElementById("toastMessage")
        .textContent = message;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}



/* =====================================================
                    NOTIFICATION
===================================================== */

document
    .getElementById("notificationBtn")
    .addEventListener("click", () => {

        showToast(
            "Notifications",
            "You have 3 new SkillSwap updates."
        );

    });



/* =====================================================
                    DAILY CHALLENGE TIMER
===================================================== */

function updateChallengeTimer() {

    const now = new Date();

    const tomorrow = new Date();

    tomorrow.setHours(24,0,0,0);

    const difference =
        tomorrow - now;


    const hours =
        Math.floor(
            difference / (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (difference / (1000 * 60)) % 60
        );

    const seconds =
        Math.floor(
            (difference / 1000) % 60
        );


    const timer =
        document.getElementById(
            "challengeTimer"
        );


    timer.textContent =
        `${String(hours).padStart(2,"0")}:` +
        `${String(minutes).padStart(2,"0")}:` +
        `${String(seconds).padStart(2,"0")}`;

}


setInterval(updateChallengeTimer,1000);

updateChallengeTimer();



/* =====================================================
                    CHALLENGE
===================================================== */

function startChallenge() {

    showToast(
        "Challenge ready ⚡",
        "Opening today's Logic Sprint..."
    );


    setTimeout(() => {

        window.location.href =
            "challenges.html";

    },1200);

}



/* =====================================================
                    MENTORS
===================================================== */

function openMentors() {

    showToast(
        "Mentorship",
        "Finding mentors who match your goals..."
    );


    setTimeout(() => {

        window.location.href =
            "mentorship.html";

    },1200);

}



/* =====================================================
                    MATCHES
===================================================== */

function discoverMatches() {

    showToast(
        "Smart matching",
        "Finding your best skill matches..."
    );

}



/* =====================================================
                    AVATAR BUTTON
===================================================== */

document
    .querySelector(".avatar-edit")
    .addEventListener("click", () => {

        showToast(
            "Profile photo",
            "Photo upload will be connected later."
        );

    });



/* =====================================================
                    ADD SKILL
===================================================== */

document
    .querySelector(".icon-button")
    .addEventListener("click", () => {

        showToast(
            "Add skill",
            "Skill management will be available soon."
        );

});



/* =====================================================
                    SMALL BUTTONS
===================================================== */

document.querySelectorAll(".text-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            showToast(
                "Coming soon",
                "This section will open in the next version."
            );

        });

    });



/* =====================================================
                    ESCAPE MODAL
===================================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        modal.classList.remove("show");

    }

});
