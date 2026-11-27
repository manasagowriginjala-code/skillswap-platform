document.addEventListener("DOMContentLoaded", () => {


    /* ================= ELEMENTS ================= */

    const timer =
        document.getElementById("timer");

    const duration =
        document.getElementById("duration");

    const connectionStatus =
        document.getElementById("connectionStatus");

    const micBtn =
        document.getElementById("micBtn");

    const cameraBtn =
        document.getElementById("cameraBtn");

    const partnerMic =
        document.getElementById("partnerMic");

    const goalList =
        document.getElementById("goalList");

    const goalProgress =
        document.getElementById("goalProgress");

    const miniInput =
        document.getElementById("miniInput");

    const miniSend =
        document.getElementById("miniSend");

    const miniMessages =
        document.getElementById("miniMessages");

    const sharedNotes =
        document.getElementById("sharedNotes");

    const saveStatus =
        document.getElementById("saveStatus");

    const completeBtn =
        document.getElementById("completeBtn");

    const completeModal =
        document.getElementById("completeModal");

    const closeComplete =
        document.getElementById("closeComplete");

    const finishBtn =
        document.getElementById("finishBtn");

    const ratingLabel =
        document.getElementById("ratingLabel");

    const toast =
        document.getElementById("toast");

    const toastTitle =
        document.getElementById("toastTitle");

    const toastMessage =
        document.getElementById("toastMessage");


    /* ================= SESSION TIMER ================= */

    let seconds = 0;

    const timerInterval =
        setInterval(() => {

            seconds++;

            const hours =
                Math.floor(seconds / 3600);

            const minutes =
                Math.floor(
                    (seconds % 3600) / 60
                );

            const secs =
                seconds % 60;


            const formatted =
                `${String(hours).padStart(2,"0")}:` +
                `${String(minutes).padStart(2,"0")}:` +
                `${String(secs).padStart(2,"0")}`;


            timer.textContent =
                formatted;


            duration.textContent =
                `${String(hours).padStart(2,"0")}:` +
                `${String(minutes).padStart(2,"0")}`;

        }, 1000);



    /* ================= TOAST ================= */

    function showToast(title, message) {

        toastTitle.textContent =
            title;

        toastMessage.textContent =
            message;

        toast.classList.add("show");


        setTimeout(() => {

            toast.classList.remove("show");

        }, 2800);

    }



    /* ================= MICROPHONE ================= */

    micBtn.addEventListener(
        "click",
        () => {

            micBtn.classList.toggle(
                "active"
            );


            const muted =
                !micBtn.classList.contains(
                    "active"
                );


            micBtn.innerHTML =
                muted
                    ? '<i class="fa-solid fa-microphone-slash"></i>'
                    : '<i class="fa-solid fa-microphone"></i>';


            showToast(
                muted
                    ? "Microphone muted"
                    : "Microphone on",
                muted
                    ? "Others cannot hear you."
                    : "Your microphone is active."
            );

        }
    );



    /* ================= CAMERA ================= */

    cameraBtn.addEventListener(
        "click",
        () => {

            cameraBtn.classList.toggle(
                "active"
            );


            const off =
                !cameraBtn.classList.contains(
                    "active"
                );


            cameraBtn.innerHTML =
                off
                    ? '<i class="fa-solid fa-video-slash"></i>'
                    : '<i class="fa-solid fa-video"></i>';


            showToast(
                off
                    ? "Camera off"
                    : "Camera on",
                off
                    ? "Your camera is disabled."
                    : "Your camera is active."
            );

        }
    );



    /* ================= GOALS ================= */

    function updateGoals() {

        const goals =
            goalList.querySelectorAll(
                ".goal"
            );

        let completed = 0;


        goals.forEach(goal => {

            const checkbox =
                goal.querySelector(
                    "input"
                );


            if (checkbox.checked) {

                completed++;

                goal.classList.add(
                    "completed"
                );

            } else {

                goal.classList.remove(
                    "completed"
                );

            }

        });


        goalProgress.textContent =
            `${completed} / ${goals.length} complete`;


        if (
            completed === goals.length
        ) {

            showToast(
                "Goals completed! 🎉",
                "You finished today's learning plan."
            );

        }

    }


    goalList
        .querySelectorAll("input")
        .forEach(input => {

            input.addEventListener(
                "change",
                updateGoals
            );

        });



    /* ================= MINI CHAT ================= */

    function sendMiniMessage() {

        const text =
            miniInput.value.trim();


        if (!text) return;


        const message =
            document.createElement("div");

        message.className =
            "mini-message sent";

        message.textContent =
            text;


        miniMessages.appendChild(
            message
        );


        miniInput.value = "";


        miniMessages.scrollTop =
            miniMessages.scrollHeight;


        simulatePartnerReply();

    }


    miniSend.addEventListener(
        "click",
        sendMiniMessage
    );


    miniInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                sendMiniMessage();

            }

        }
    );


    /* ================= SIMULATED REPLY ================= */

    function simulatePartnerReply() {

        const replies = [

            "Nice! That makes sense 👍",

            "Let's try a practical example.",

            "Exactly! You're getting it.",

            "Great explanation! 🔥",

            "Can we try one more example?"

        ];


        setTimeout(() => {

            const message =
                document.createElement("div");

            message.className =
                "mini-message received";

            message.textContent =
                replies[
                    Math.floor(
                        Math.random() *
                        replies.length
                    )
                ];


            miniMessages.appendChild(
                message
            );


            miniMessages.scrollTop =
                miniMessages.scrollHeight;

        }, 1200);

    }



    /* ================= NOTES ================= */

    const savedNotes =
        localStorage.getItem(
            "skillswap_session_notes"
        );


    if (savedNotes) {

        sharedNotes.value =
            savedNotes;

    }


    let saveTimeout;


    sharedNotes.addEventListener(
        "input",
        () => {

            saveStatus.textContent =
                "Saving...";


            clearTimeout(
                saveTimeout
            );


            saveTimeout =
                setTimeout(() => {

                    localStorage.setItem(
                        "skillswap_session_notes",
                        sharedNotes.value
                    );


                    saveStatus.textContent =
                        "Auto-saved locally";

                }, 500);

        }
    );



    /* ================= FULLSCREEN ================= */

    document
        .getElementById("fullscreenBtn")
        .addEventListener(
            "click",
            async () => {

                try {

                    if (
                        !document.fullscreenElement
                    ) {

                        await document.documentElement
                            .requestFullscreen();

                    } else {

                        await document.exitFullscreen();

                    }

                } catch {

                    showToast(
                        "Fullscreen unavailable",
                        "Your browser does not allow fullscreen."
                    );

                }

            }
        );



    /* ================= NOTES BUTTON ================= */

    document
        .getElementById("notesBtn")
        .addEventListener(
            "click",
            () => {

                sharedNotes.focus();

                sharedNotes.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }
        );



    /* ================= ADD RESOURCE ================= */

    document
        .getElementById("addResourceBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Add resource",
                    "Resource sharing will connect to your backend."
                );

            }
        );



    /* ================= COMPLETE SESSION ================= */

    completeBtn.addEventListener(
        "click",
        () => {

            completeModal.classList.add(
                "show"
            );

        }
    );


    closeComplete.addEventListener(
        "click",
        () => {

            completeModal.classList.remove(
                "show"
            );

        }
    );


    completeModal.addEventListener(
        "click",
        event => {

            if (
                event.target === completeModal
            ) {

                completeModal.classList.remove(
                    "show"
                );

            }

        }
    );



    /* ================= RATING ================= */

    let selectedRating = 0;


    document
        .querySelectorAll(".rating button")
        .forEach(star => {

            star.addEventListener(
                "click",
                () => {

                    selectedRating =
                        Number(
                            star.dataset.rating
                        );


                    document
                        .querySelectorAll(
                            ".rating button"
                        )
                        .forEach(item => {

                            item.classList.toggle(
                                "selected",
                                Number(
                                    item.dataset.rating
                                ) <= selectedRating
                            );

                        });


                    ratingLabel.textContent =
                        getRatingText(
                            selectedRating
                        );

                }
            );

        });


    function getRatingText(rating) {

        const labels = {

            1: "We'll work on making it better.",
            2: "Thanks for the honest feedback.",
            3: "A solid learning session.",
            4: "Great session! ⭐",
            5: "Amazing! You both nailed it! 🔥"

        };


        return labels[rating];

    }



    /* ================= FINISH ================= */

    finishBtn.addEventListener(
        "click",
        () => {

            if (selectedRating === 0) {

                showToast(
                    "Select a rating",
                    "Please rate your SkillSwap session."
                );

                return;

            }


            clearInterval(
                timerInterval
            );


            completeModal.classList.remove(
                "show"
            );


            showToast(
                "Session completed 🎉",
                `You gave this session ${selectedRating}/5 stars.`
            );


            setTimeout(() => {

                window.location.href =
                    "session-complete.html";

            }, 1800);

        }
    );



    /* ================= LEAVE ================= */

    document
        .getElementById("leaveBtn")
        .addEventListener(
            "click",
            () => {

                const confirmLeave =
                    confirm(
                        "Leave this SkillSwap session?"
                    );


                if (confirmLeave) {

                    window.location.href =
                        "messages.html";

                }

            }
        );



    /* ================= CONNECTION ================= */

    setTimeout(() => {

        connectionStatus.textContent =
            "Excellent connection";

    }, 2000);


    /* ================= INITIAL ================= */

    updateGoals();

});
