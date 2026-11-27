document.addEventListener("DOMContentLoaded", () => {

    const messageInput =
        document.getElementById("messageInput");

    const sendBtn =
        document.getElementById("sendBtn");

    const messages =
        document.getElementById("messages");

    const toast =
        document.getElementById("toast");

    const toastTitle =
        document.getElementById("toastTitle");

    const toastMessage =
        document.getElementById("toastMessage");

    const typingIndicator =
        document.getElementById("typingIndicator");


    /* =========================================
       TOAST
    ========================================= */

    function showToast(title, message) {

        toastTitle.textContent = title;
        toastMessage.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);

    }


    /* =========================================
       SEND MESSAGE
    ========================================= */

    function sendMessage() {

        const text =
            messageInput.value.trim();

        if (!text) return;


        const message =
            document.createElement("div");

        message.className =
            "message sent";


        const now =
            new Date();

        const time =
            now.toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit"
            });


        message.innerHTML = `

            <div class="message-content">

                <div class="message-bubble">
                    ${escapeHTML(text)}
                </div>

                <div class="message-time">
                    ${time}
                    <span class="seen">✓</span>
                </div>

            </div>

        `;


        messages.insertBefore(
            message,
            typingIndicator
        );


        messageInput.value = "";

        autoResize();

        scrollToBottom();


        /*
           Simulated response.

           Later backend/API can replace this.
        */

        setTimeout(() => {

            typingIndicator.style.display =
                "flex";

            scrollToBottom();

        }, 500);


        setTimeout(() => {

            typingIndicator.style.display =
                "none";


            const replies = [

                "Sounds great! 👍",

                "Perfect. Let's do it!",

                "Sure, I can help with that.",

                "That works for me! 😄",

                "Let's schedule a session."

            ];


            const reply =
                replies[
                    Math.floor(
                        Math.random() *
                        replies.length
                    )
                ];


            addReceivedMessage(reply);

        }, 1800);

    }


    /* =========================================
       ADD RECEIVED MESSAGE
    ========================================= */

    function addReceivedMessage(text) {

        const message =
            document.createElement("div");

        message.className =
            "message received";


        message.innerHTML = `

            <div class="message-avatar">
                A
            </div>

            <div class="message-content">

                <div class="message-bubble">
                    ${escapeHTML(text)}
                </div>

                <div class="message-time">
                    ${new Date().toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit"
                    })}
                </div>

            </div>

        `;


        messages.insertBefore(
            message,
            typingIndicator
        );

        scrollToBottom();

    }


    /* =========================================
       ENTER TO SEND
    ========================================= */

    messageInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter" &&
                !event.shiftKey
            ) {

                event.preventDefault();

                sendMessage();

            }

        }
    );


    sendBtn.addEventListener(
        "click",
        sendMessage
    );


    /* =========================================
       AUTO RESIZE
    ========================================= */

    function autoResize() {

        messageInput.style.height =
            "auto";

        messageInput.style.height =
            Math.min(
                messageInput.scrollHeight,
                80
            ) + "px";

    }


    messageInput.addEventListener(
        "input",
        autoResize
    );


    /* =========================================
       QUICK REPLIES
    ========================================= */

    document
        .querySelectorAll(".quick-replies button")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    messageInput.value =
                        button.textContent.trim();

                    autoResize();

                    messageInput.focus();

                }
            );

        });


    /* =========================================
       CONVERSATION SWITCHING
    ========================================= */

    const conversations =
        document.querySelectorAll(
            ".conversation"
        );


    conversations.forEach(
        conversation => {

            conversation.addEventListener(
                "click",
                () => {

                    conversations.forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );


                    conversation.classList.add(
                        "active"
                    );


                    const name =
                        conversation.dataset.name;


                    document
                        .getElementById(
                            "chatPersonName"
                        )
                        .textContent =
                        name;


                    const status =
                        conversation.dataset.status;


                    document
                        .getElementById(
                            "chatStatus"
                        )
                        .textContent =
                        status === "online"
                            ? "Online · Active now"
                            : "Offline · Last seen recently";


                    showToast(
                        "Conversation opened",
                        `Chatting with ${name}`
                    );


                    /*
                       Later:

                       fetch user profile
                       from backend/database.
                    */

                }
            );

        }
    );


    /* =========================================
       SEARCH CONVERSATIONS
    ========================================= */

    const search =
        document.getElementById(
            "chatSearch"
        );


    search.addEventListener(
        "input",
        () => {

            const query =
                search.value
                    .toLowerCase()
                    .trim();


            conversations.forEach(
                conversation => {

                    const name =
                        conversation.dataset.name
                            .toLowerCase();


                    conversation.style.display =
                        name.includes(query)
                            ? "flex"
                            : "none";

                }
            );

        }
    );


    /* =========================================
       FILTERS
    ========================================= */

    document
        .querySelectorAll(".filter")
        .forEach(filter => {

            filter.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(".filter")
                        .forEach(
                            item =>
                                item.classList.remove(
                                    "active"
                                )
                        );


                    filter.classList.add(
                        "active"
                    );


                    const type =
                        filter.dataset.filter;


                    conversations.forEach(
                        conversation => {

                            if (type === "all") {

                                conversation.style.display =
                                    "flex";

                            }

                            else if (
                                type === "unread"
                            ) {

                                conversation.style.display =
                                    conversation.dataset.unread === "true"
                                        ? "flex"
                                        : "none";

                            }

                            else if (
                                type === "online"
                            ) {

                                conversation.style.display =
                                    conversation.dataset.status === "online"
                                        ? "flex"
                                        : "none";

                            }

                        }
                    );

                }
            );

        });


    /* =========================================
       SCHEDULE SESSION
    ========================================= */

    const modal =
        document.getElementById(
            "sessionModal"
        );

    const scheduleBtn =
        document.getElementById(
            "scheduleBtn"
        );

    const scheduleFullBtn =
        document.getElementById(
            "scheduleFullBtn"
        );

    const closeModal =
        document.getElementById(
            "closeModal"
        );

    const confirmSession =
        document.getElementById(
            "confirmSession"
        );


    function openSchedule() {

        modal.classList.add("show");

    }


    scheduleBtn.addEventListener(
        "click",
        openSchedule
    );

    scheduleFullBtn.addEventListener(
        "click",
        openSchedule
    );


    closeModal.addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "show"
            );

        }
    );


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                modal.classList.remove(
                    "show"
                );

            }

        }
    );


    confirmSession.addEventListener(
        "click",
        () => {

            const date =
                document.getElementById(
                    "sessionDate"
                ).value;

            const time =
                document.getElementById(
                    "sessionTime"
                ).value;


            if (!date || !time) {

                showToast(
                    "Missing details",
                    "Please choose date and time."
                );

                return;

            }


            modal.classList.remove(
                "show"
            );


            showToast(
                "Session scheduled",
                "Your SkillSwap session is ready."
            );

        }
    );


  /* =========================================
   START SESSION
========================================= */

const startSessionBtn =
    document.getElementById("startSessionBtn");


if (startSessionBtn) {

    startSessionBtn.addEventListener(
        "click",
        () => {

            const partner =
                document
                    .getElementById("chatPersonName")
                    .textContent
                    .trim();


            /*
               Save current partner temporarily.

               Later backend lo actual user ID
               and session ID store chestham.
            */

            sessionStorage.setItem(
                "skillSwapPartner",
                partner
            );

            sessionStorage.setItem(
                "sessionMode",
                "instant"
            );


            showToast(
                "Learning room ready",
                `Opening your session with ${partner}...`
            );


            setTimeout(() => {

                window.location.href =
                    "skill-session.html";

            }, 700);

        }
    );

}

    /* =========================================
       RESOURCE BUTTON
    ========================================= */

    document
        .getElementById("resourceBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Resource sharing",
                    "Resource picker is ready."
                );

            }
        );


    /* =========================================
       ATTACHMENT
    ========================================= */

    document
        .getElementById("attachBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Attachments",
                    "File sharing will be connected to the backend."
                );

            }
        );


    /* =========================================
       EMOJI
    ========================================= */

    document
        .getElementById("emojiBtn")
        .addEventListener(
            "click",
            () => {

                messageInput.value += " 😊";

                messageInput.focus();

                autoResize();

            }
        );


    /* =========================================
       SEARCH MESSAGES
    ========================================= */

    document
        .getElementById("messageSearchBtn")
        .addEventListener(
            "click",
            () => {

                const query =
                    prompt(
                        "Search messages"
                    );


                if (!query) return;


                const allMessages =
                    document.querySelectorAll(
                        ".message-bubble"
                    );


                let found = false;


                allMessages.forEach(
                    bubble => {

                        if (
                            bubble.textContent
                                .toLowerCase()
                                .includes(
                                    query.toLowerCase()
                                )
                        ) {

                            bubble.style.outline =
                                "2px solid #6659e8";

                            bubble.scrollIntoView({
                                behavior: "smooth",
                                block: "center"
                            });

                            found = true;

                        }

                        else {

                            bubble.style.outline =
                                "";

                        }

                    }
                );


                showToast(
                    found
                        ? "Message found"
                        : "No results",
                    found
                        ? `Found "${query}"`
                        : "Try another keyword."
                );

            }
        );


    /* =========================================
       MORE MENU
    ========================================= */

    document
        .getElementById("moreBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "Conversation options",
                    "More controls are available here."
                );

            }
        );


    /* =========================================
       NEW CHAT
    ========================================= */

    document
        .getElementById("newChatBtn")
        .addEventListener(
            "click",
            () => {

                showToast(
                    "New conversation",
                    "Choose a skill match to start chatting."
                );

                setTimeout(() => {

                    window.location.href =
                        "find-match.html";

                }, 900);

            }
        );


    /* =========================================
       SCROLL
    ========================================= */

    function scrollToBottom() {

        messages.scrollTop =
            messages.scrollHeight;

    }


    /* =========================================
       SECURITY
    ========================================= */

    function escapeHTML(text) {

        const div =
            document.createElement("div");

        div.textContent = text;

        return div.innerHTML;

    }


    scrollToBottom();

});
