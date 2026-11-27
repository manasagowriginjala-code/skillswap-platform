```javascript
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       PARTNER DATA
    ===================================================== */

    const partner =
        sessionStorage.getItem("skillSwapPartner") || "Ashok";

    const partnerName =
        document.getElementById("partnerName");

    const partnerInitial =
        document.getElementById("partnerInitial");


    partnerName.textContent = partner;

    partnerInitial.textContent =
        partner.charAt(0).toUpperCase();



    /* =====================================================
       RATING SYSTEM
    ===================================================== */

    const stars =
        document.querySelectorAll(
            "#ratingStars button"
        );

    const ratingText =
        document.getElementById("ratingText");

    let selectedRating = 0;


    const ratingMessages = {

        1: "We'll help improve this experience.",
        2: "Thanks. We'll keep improving.",
        3: "Good exchange!",
        4: "Great learning partner!",
        5: "Excellent exchange! ⭐"

    };


    stars.forEach(star => {

        star.addEventListener(
            "mouseenter",
            () => {

                const rating =
                    Number(
                        star.dataset.rating
                    );

                highlightStars(rating);

            }
        );


        star.addEventListener(
            "mouseleave",
            () => {

                highlightStars(
                    selectedRating
                );

            }
        );


        star.addEventListener(
            "click",
            () => {

                selectedRating =
                    Number(
                        star.dataset.rating
                    );

                highlightStars(
                    selectedRating
                );

                ratingText.textContent =
                    ratingMessages[
                        selectedRating
                    ];

            }
        );

    });


    function highlightStars(rating) {

        stars.forEach(star => {

            const value =
                Number(
                    star.dataset.rating
                );

            star.classList.toggle(
                "active",
                value <= rating
            );

        });

    }



    /* =====================================================
       FEEDBACK TAGS
    ===================================================== */

    const feedbackTags =
        document.querySelectorAll(
            ".feedback-tags button"
        );


    const selectedFeedback = new Set();


    feedbackTags.forEach(tag => {

        tag.addEventListener(
            "click",
            () => {

                const value =
                    tag.dataset.feedback;


                if (
                    selectedFeedback.has(value)
                ) {

                    selectedFeedback.delete(value);

                    tag.classList.remove(
                        "selected"
                    );

                } else {

                    selectedFeedback.add(value);

                    tag.classList.add(
                        "selected"
                    );

                }

            }
        );

    });



    /* =====================================================
       SUBMIT FEEDBACK
    ===================================================== */

    const submitFeedback =
        document.getElementById(
            "submitFeedback"
        );


    submitFeedback.addEventListener(
        "click",
        () => {

            if (selectedRating === 0) {

                showNotification(
                    "Choose a rating first",
                    "Tell us how your exchange went ⭐"
                );

                return;

            }


            const feedbackText =
                document
                    .getElementById("feedbackText")
                    .value
                    .trim();


            /*
                Frontend simulation.

                Later backend will send:

                {
                    partnerId,
                    rating,
                    tags,
                    comment,
                    sessionId
                }

                to the database.
            */


            const feedbackData = {

                partner,
                rating: selectedRating,

                tags:
                    [...selectedFeedback],

                comment:
                    feedbackText,

                submittedAt:
                    new Date().toISOString()

            };


            localStorage.setItem(
                "lastSkillSwapFeedback",
                JSON.stringify(
                    feedbackData
                )
            );


            submitFeedback.disabled = true;

            submitFeedback.innerHTML =
                `
                    <i class="fa-solid fa-check"></i>
                    Feedback submitted
                `;


            showNotification(
                "Thank you! ❤️",
                "Your feedback helps improve SkillSwap."
            );

        }
    );



    /* =====================================================
       SKIP FEEDBACK
    ===================================================== */

    document
        .getElementById("skipFeedback")
        .addEventListener(
            "click",
            () => {

                showNotification(
                    "Skipped",
                    "You can share feedback later."
                );

            }
        );



    /* =====================================================
       XP POPUP
    ===================================================== */

    const xpPopup =
        document.getElementById(
            "xpPopup"
        );


    setTimeout(() => {

        xpPopup.classList.add("show");

    }, 900);


    setTimeout(() => {

        xpPopup.classList.remove("show");

    }, 5000);



    /* =====================================================
       DYNAMIC XP COUNTER
    ===================================================== */

    const xpElement =
        document.querySelector(
            ".xp-card strong"
        );


    animateXP(
        xpElement,
        0,
        120,
        1000
    );


    function animateXP(
        element,
        start,
        end,
        duration
    ) {

        let startTime = null;


        function update(timestamp) {

            if (!startTime)
                startTime = timestamp;


            const progress =
                Math.min(
                    (timestamp - startTime) /
                    duration,
                    1
                );


            const value =
                Math.floor(
                    start +
                    (end - start) *
                    progress
                );


            element.textContent =
                `+${value} XP`;


            if (progress < 1) {

                requestAnimationFrame(
                    update
                );

            }

        }


        requestAnimationFrame(
            update
        );

    }



    /* =====================================================
       NOTIFICATION
    ===================================================== */

    function showNotification(
        title,
        message
    ) {

        const notification =
            document.createElement(
                "div"
            );


        notification.className =
            "custom-notification";


        notification.innerHTML = `

            <div class="notification-icon">
                <i class="fa-solid fa-check"></i>
            </div>

            <div>

                <strong>
                    ${escapeHTML(title)}
                </strong>

                <span>
                    ${escapeHTML(message)}
                </span>

            </div>

        `;


        document.body.appendChild(
            notification
        );


        setTimeout(() => {

            notification.classList.add(
                "show"
            );

        }, 50);


        setTimeout(() => {

            notification.classList.remove(
                "show"
            );


            setTimeout(() => {

                notification.remove();

            }, 400);

        }, 3500);

    }



    /* =====================================================
       SECURITY
    ===================================================== */

    function escapeHTML(text) {

        const div =
            document.createElement(
                "div"
            );

        div.textContent = text;

        return div.innerHTML;

    }

});
```

