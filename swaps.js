document.addEventListener("DOMContentLoaded", () => {

    const tabs =
        document.querySelectorAll(".tab");

    const cards =
        document.querySelectorAll(".swap-card");

    const searchInput =
        document.getElementById("swapSearch");

    const skillFilter =
        document.getElementById("skillFilter");

    const emptyState =
        document.getElementById("emptyState");

    const toast =
        document.getElementById("toast");

    const toastTitle =
        document.getElementById("toastTitle");

    const toastMessage =
        document.getElementById("toastMessage");

    const modal =
        document.getElementById("swapModal");


    let currentTab = "active";
    let currentPerson = "Ashok";


    /* ================= TOAST ================= */

    function showToast(title, message) {

        toastTitle.textContent = title;
        toastMessage.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);

    }


    /* ================= FILTER ================= */

    function filterSwaps() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();

        const skill =
            skillFilter.value;

        let visible = 0;


        cards.forEach(card => {

            const type =
                card.dataset.type;

            const name =
                card.dataset.name
                    .toLowerCase();

            const skills =
                card.dataset.skills
                    .toLowerCase();


            const matchesTab =
                type === currentTab;

            const matchesSearch =
                name.includes(search) ||
                skills.includes(search);

            const matchesSkill =
                skill === "all" ||
                skills.includes(skill);


            if (
                matchesTab &&
                matchesSearch &&
                matchesSkill
            ) {

                card.style.display =
                    "block";

                visible++;

            }

            else {

                card.style.display =
                    "none";

            }

        });


        emptyState.style.display =
            visible === 0
                ? "block"
                : "none";

    }


    /* ================= TABS ================= */

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            tabs.forEach(item => {

                item.classList.remove("active");

            });

            tab.classList.add("active");

            currentTab =
                tab.dataset.tab;

            filterSwaps();

        });

    });


    searchInput.addEventListener(
        "input",
        filterSwaps
    );


    skillFilter.addEventListener(
        "change",
        filterSwaps
    );


    /* ================= VIEW SWAP ================= */

    window.openSwap = function(name) {

        currentPerson = name;

        document.getElementById(
            "modalName"
        ).textContent = name;


        if (name === "Gowri") {

            document.getElementById(
                "modalRole"
            ).textContent =
                "Python Developer · DSA Enthusiast";

        }

        else if (name === "Ashok") {

            document.getElementById(
                "modalRole"
            ).textContent =
                "Full Stack Developer";

        }

        else {

            document.getElementById(
                "modalRole"
            ).textContent =
                "SkillSwap Partner";

        }


        modal.classList.add("show");

    };


    window.closeSwapModal = function() {

        modal.classList.remove("show");

    };


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                closeSwapModal();

            }

        }
    );


    /* ================= OPEN CHAT ================= */

    window.openChat = function(name) {

        showToast(
            "Opening conversation",
            `Chatting with ${name}`
        );

        setTimeout(() => {

            window.location.href =
                "messages.html";

        }, 700);

    };


    window.openChatFromModal = function() {

        closeSwapModal();

        openChat(currentPerson);

    };


    /* ================= START SESSION ================= */

    window.startSession = function(name) {

        showToast(
            "Starting skill session",
            `Opening your exchange room with ${name}`
        );


        setTimeout(() => {

            window.location.href =
                "skill-session.html";

        }, 700);

    };


    window.startSessionFromModal = function() {

        closeSwapModal();

        startSession(currentPerson);

    };


    /* ================= ACCEPT REQUEST ================= */

    window.acceptRequest = function(name) {

        showToast(
            "Swap accepted 🎉",
            `Your skill exchange with ${name} is now active.`
        );


        setTimeout(() => {

            location.reload();

        }, 1000);

    };


    /* ================= REJECT ================= */

    window.rejectRequest = function(name) {

        const confirmed =
            confirm(
                `Decline the skill swap request from ${name}?`
            );


        if (!confirmed) return;


        showToast(
            "Request declined",
            `You declined ${name}'s swap request.`
        );


        setTimeout(() => {

            location.reload();

        }, 900);

    };


    /* ================= CANCEL ================= */

    window.cancelRequest = function(name) {

        const confirmed =
            confirm(
                `Cancel your swap request to ${name}?`
            );


        if (!confirmed) return;


        showToast(
            "Request cancelled",
            `Your request to ${name} was cancelled.`
        );


        setTimeout(() => {

            location.reload();

        }, 900);

    };


    /* ================= SEARCH BUTTON ================= */

    document
        .getElementById("searchBtn")
        .addEventListener(
            "click",
            () => {

                searchInput.focus();

                searchInput.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }
        );


    /* ================= NOTIFICATIONS ================= */

    document
        .getElementById("notificationBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Notifications",
                    "You have 2 new swap updates."
                );

            }
        );


    document
        .getElementById("notificationTop")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Notifications",
                    "You have 2 new swap updates."
                );

            }
        );


    /* ================= LOGOUT ================= */

    window.logout = function() {

        const confirmed =
            confirm(
                "Are you sure you want to logout?"
            );


        if (!confirmed) return;


        localStorage.clear();

        window.location.href =
            "login.html";

    };


    /* ================= INITIAL ================= */

    filterSwaps();

});
