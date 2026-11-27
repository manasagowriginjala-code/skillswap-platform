/* =====================================================
   SKILLSWAP DASHBOARD
   Frontend architecture prepared for future API/backend
===================================================== */


/* =====================================================
   CENTRAL DATA LAYER

   Later backend/API response can replace this object.
===================================================== */

const dashboardData = {

    user: {
        id: null,
        name: "Manasa",
        role: "Explorer",
        profileCompletion: 78,
        xp: 1240,
        level: 6,
        streak: 12
    },

    skills: {

        teaching: [
            {
                name: "HTML & CSS",
                level: "Advanced"
            },
            {
                name: "JavaScript",
                level: "Intermediate"
            },
            {
                name: "Git & GitHub",
                level: "Intermediate"
            }
        ],

        learning: [
            {
                name: "React",
                level: "Beginner"
            },
            {
                name: "Node.js",
                level: "Beginner"
            },
            {
                name: "System Design",
                level: "Exploring"
            }
        ]

    },

    matches: [
        {
            id: null,
            name: "Gowri",
            match: 94,
            teaches: ["Python", "DSA", "Problem Solving"],
            wantsToLearn: ["JavaScript"],
            verified: true,
            online: true
        }
    ],

    notifications: [
        {
            type: "match",
            title: "New skill match",
            message: "Gowri is a 94% match for your goals.",
            unread: true
        },

        {
            type: "swap",
            title: "Swap request received",
            message: "You have a new skill exchange request.",
            unread: true
        }
    ]

};


/* =====================================================
   DOM READY
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeDashboard();

});


/* =====================================================
   INITIALIZE
===================================================== */

function initializeDashboard() {

    updateUserInformation();

    updateDate();

    animateCounters();

    initializeGlobalSearch();

    initializeKeyboardShortcuts();

    initializeCardAnimations();

}


/* =====================================================
   USER INFORMATION
===================================================== */

function updateUserInformation() {

    const name =
        dashboardData.user.name;

    const welcomeName =
        document.getElementById("welcomeName");

    const sidebarName =
        document.getElementById("sidebarUserName");

    if (welcomeName) {
        welcomeName.textContent = name;
    }

    if (sidebarName) {
        sidebarName.textContent = name;
    }

}


/* =====================================================
   DATE
===================================================== */

function updateDate() {

    const dateElement =
        document.getElementById("currentDate");

    if (!dateElement) return;

    const now = new Date();

    const formatted =
        new Intl.DateTimeFormat(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric"
            }
        ).format(now);

    dateElement.textContent =
        formatted;

}


/* =====================================================
   COUNTER ANIMATION
===================================================== */

function animateCounters() {

    const counters =
        document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target =
            Number(counter.dataset.value);

        let current = 0;

        const duration = 1000;

        const start =
            performance.now();


        function update(time) {

            const progress =
                Math.min(
                    (time - start) / duration,
                    1
                );

            const eased =
                1 - Math.pow(
                    1 - progress,
                    3
                );

            current =
                Math.floor(
                    eased * target
                );

            counter.textContent =
                current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            }

        }

        requestAnimationFrame(update);

    });

}


/* =====================================================
   NAVIGATION
===================================================== */

function goTo(page) {

    if (!page) return;

    window.location.href = page;

}


function goProfile() {

    window.location.href =
        "profile.html";

}


/* =====================================================
   MATCH ACTIONS
===================================================== */

function sendSwapRequest(name) {

    showToast(
        "Swap request sent",
        `Your skill swap request to ${name} has been sent.`
    );

    setTimeout(() => {

        window.location.href =
            "swaps.html";

    }, 900);

}


function viewMatch(name) {

    /*
       Future:

       /mentor-profile.html?id=...
       OR
       /user-profile.html?id=...
    */

    showToast(
        "Opening profile",
        `Loading ${name}'s skill profile...`
    );

    setTimeout(() => {

        window.location.href =
            "find-match.html";

    }, 600);

}


/* =====================================================
   SEARCH
===================================================== */

function openSearch() {

    const overlay =
        document.getElementById(
            "searchOverlay"
        );

    if (!overlay) return;

    overlay.classList.add("show");

    document.body.style.overflow =
        "hidden";

    setTimeout(() => {

        const input =
            document.getElementById(
                "globalSearch"
            );

        if (input) input.focus();

    }, 150);

}


function closeSearch() {

    const overlay =
        document.getElementById(
            "searchOverlay"
        );

    if (!overlay) return;

    overlay.classList.remove("show");

    document.body.style.overflow =
        "";

}


function initializeGlobalSearch() {

    const input =
        document.getElementById(
            "globalSearch"
        );

    if (!input) return;

    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                const query =
                    input.value.trim();

                if (!query) return;

                searchSkill(query);

            }

        }
    );

}


function searchSkill(skill) {

    if (!skill) return;

    /*
       Future backend:

       GET /api/search?q=python

       Results can be rendered into
       search-results.html
    */

    localStorage.setItem(
        "skillSearchQuery",
        skill
    );

    window.location.href =
        "explore.html";

}


/* =====================================================
   NOTIFICATIONS
   Interactive frontend notification system
===================================================== */

const notificationStorageKey =
    "skillswapNotifications";


/* -----------------------------------------------------
   LOAD NOTIFICATIONS
----------------------------------------------------- */

function getNotifications() {

    const saved =
        localStorage.getItem(
            notificationStorageKey
        );

    if (saved) {

        try {

            return JSON.parse(saved);

        } catch (error) {

            console.error(
                "Unable to load notifications",
                error
            );

        }

    }


    return dashboardData.notifications || [];

}


/* -----------------------------------------------------
   SAVE NOTIFICATIONS
----------------------------------------------------- */

function saveNotifications(
    notifications
) {

    localStorage.setItem(
        notificationStorageKey,
        JSON.stringify(notifications)
    );

}


/* -----------------------------------------------------
   RENDER NOTIFICATIONS
----------------------------------------------------- */

function renderNotifications() {

    const list =
        document.querySelector(
            ".notification-list"
        );

    if (!list) return;


    const notifications =
        getNotifications();


    list.innerHTML = "";


    if (!notifications.length) {

        list.innerHTML = `

            <div class="notification-empty">

                <i class="fa-regular fa-bell-slash"></i>

                <strong>
                    You're all caught up
                </strong>

                <p>
                    No new notifications right now.
                </p>

            </div>

        `;

        updateNotificationBadge();

        return;

    }


    notifications.forEach(
        (notification, index) => {

            const item =
                document.createElement("div");


            item.className =
                `notification-item ${
                    notification.unread
                        ? "unread"
                        : ""
                }`;


            item.dataset.index =
                index;


            const iconClass =
                getNotificationIcon(
                    notification.type
                );


            item.innerHTML = `

                <div class="notification-icon ${getNotificationColor(notification.type)}">

                    <i class="${iconClass}"></i>

                </div>

                <div class="notification-content">

                    <strong>
                        ${escapeNotificationHTML(
                            notification.title
                        )}
                    </strong>

                    <p>
                        ${escapeNotificationHTML(
                            notification.message
                        )}
                    </p>

                    <small>
                        ${notification.time || "Just now"}
                    </small>

                </div>

                ${
                    notification.unread
                        ? `
                            <span class="notification-dot"></span>
                          `
                        : ""
                }

            `;


            item.addEventListener(
                "click",
                () => {

                    handleNotificationClick(
                        notification,
                        index
                    );

                }
            );


            list.appendChild(item);

        }
    );


    updateNotificationBadge();

}


/* -----------------------------------------------------
   ICON
----------------------------------------------------- */

function getNotificationIcon(type) {

    const icons = {

        match:
            "fa-solid fa-wand-magic-sparkles",

        swap:
            "fa-solid fa-arrows-rotate",

        message:
            "fa-regular fa-comments",

        session:
            "fa-solid fa-video",

        completed:
            "fa-solid fa-circle-check",

        challenge:
            "fa-solid fa-trophy",

        mentor:
            "fa-solid fa-user-graduate",

        default:
            "fa-regular fa-bell"

    };


    return icons[type] ||
           icons.default;

}


/* -----------------------------------------------------
   COLOR
----------------------------------------------------- */

function getNotificationColor(type) {

    const colors = {

        match:
            "purple-bg",

        swap:
            "green-bg",

        message:
            "blue-bg",

        session:
            "blue-bg",

        completed:
            "green-bg",

        challenge:
            "orange-bg",

        mentor:
            "purple-bg"

    };


    return colors[type] ||
           "purple-bg";

}


/* -----------------------------------------------------
   NOTIFICATION BADGE
----------------------------------------------------- */

function updateNotificationBadge() {

    const notifications =
        getNotifications();


    const unreadCount =
        notifications.filter(
            notification =>
                notification.unread
        ).length;


    const badges =
        document.querySelectorAll(
            ".notification-button span"
        );


    badges.forEach(
        badge => {

            if (unreadCount > 0) {

                badge.textContent =
                    unreadCount > 9
                        ? "9+"
                        : unreadCount;

                badge.style.display =
                    "block";

            } else {

                badge.textContent = "";

                badge.style.display =
                    "none";

            }

        }
    );

}


/* -----------------------------------------------------
   OPEN
----------------------------------------------------- */

function openNotifications() {

    const overlay =
        document.getElementById(
            "notificationOverlay"
        );

    if (!overlay) return;


    renderNotifications();


    overlay.classList.add(
        "show"
    );


    document.body.style.overflow =
        "hidden";

}


/* -----------------------------------------------------
   CLOSE
----------------------------------------------------- */

function closeNotifications() {

    const overlay =
        document.getElementById(
            "notificationOverlay"
        );

    if (!overlay) return;


    overlay.classList.remove(
        "show"
    );


    document.body.style.overflow =
        "";

}


/* -----------------------------------------------------
   MARK ALL READ
----------------------------------------------------- */

function markNotificationsRead() {

    const notifications =
        getNotifications();


    notifications.forEach(
        notification => {

            notification.unread =
                false;

        }
    );


    saveNotifications(
        notifications
    );


    renderNotifications();


    showToast(
        "All caught up",
        "Your notifications have been marked as read."
    );

}


/* -----------------------------------------------------
   ADD NEW NOTIFICATION
----------------------------------------------------- */

function addNotification(
    type,
    title,
    message,
    time = "Just now"
) {

    const notifications =
        getNotifications();


    notifications.unshift({

        type: type,

        title: title,

        message: message,

        unread: true,

        time: time

    });


    saveNotifications(
        notifications
    );


    renderNotifications();


    showToast(
        title,
        message
    );

}


/* -----------------------------------------------------
   CLICK NOTIFICATION
----------------------------------------------------- */

function handleNotificationClick(
    notification,
    index
) {

    const notifications =
        getNotifications();


    if (
        notifications[index]
    ) {

        notifications[index].unread =
            false;

    }


    saveNotifications(
        notifications
    );


    renderNotifications();


    switch (
        notification.type
    ) {

        case "match":

            goTo(
                "find-match.html"
            );

            break;


        case "swap":

            goTo(
                "swaps.html"
            );

            break;


        case "message":

            goTo(
                "messages.html"
            );

            break;


        case "session":

            goTo(
                "skill-session.html"
            );

            break;


        case "completed":

            goTo(
                "dashboard.html"
            );

            break;


        case "challenge":

            goTo(
                "challenges.html"
            );

            break;


        case "mentor":

            goTo(
                "free-mentors.html"
            );

            break;


        default:

            break;

    }

}


/* -----------------------------------------------------
   ESCAPE HTML
----------------------------------------------------- */

function escapeNotificationHTML(
    text
) {

    const div =
        document.createElement("div");


    div.textContent =
        text || "";


    return div.innerHTML;

}


/* -----------------------------------------------------
   TEST / FRONTEND EVENTS
----------------------------------------------------- */

/*
   These functions can be called
   from other SkillSwap pages.

   Backend vachaka API calls
   veetini replace chestayi.
*/


function notifyNewMatch(
    name,
    match
) {

    addNotification(
        "match",
        "New skill match",
        `${name} is a ${match}% match for your goals.`
    );

}


function notifySwapRequest(
    name
) {

    addNotification(
        "swap",
        "Swap request received",
        `${name} sent you a new skill exchange request.`
    );

}


function notifyNewMessage(
    name
) {

    addNotification(
        "message",
        "New message",
        `${name} sent you a new message.`
    );

}


function notifySessionScheduled(
    name
) {

    addNotification(
        "session",
        "Session scheduled",
        `Your SkillSwap session with ${name} is scheduled.`
    );

}


function notifySessionCompleted(
    name
) {

    addNotification(
        "completed",
        "Session completed",
        `Your learning session with ${name} was completed.`
    );

}


function notifyChallengeCompleted() {

    addNotification(
        "challenge",
        "Challenge completed",
        "You earned XP from today's challenge."
    );

}


/* -----------------------------------------------------
   INITIALIZE NOTIFICATIONS
----------------------------------------------------- */

function initializeNotifications() {

    /*
       First-time default data
    */

    if (
        !localStorage.getItem(
            notificationStorageKey
        )
    ) {

        saveNotifications(
            dashboardData.notifications
        );

    }


    renderNotifications();

}


/* =====================================================
   SIDEBAR
===================================================== */

function toggleSidebar() {

    const sidebar =
        document.getElementById(
            "sidebar"
        );

    if (!sidebar) return;

    sidebar.classList.toggle(
        "open"
    );

}


/* =====================================================
   KEYBOARD SHORTCUTS
===================================================== */

function initializeKeyboardShortcuts() {

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeSearch();

                closeNotifications();

            }


            /*
               "/" → quick search
            */

            if (
                event.key === "/" &&
                document.activeElement.tagName !== "INPUT"
            ) {

                event.preventDefault();

                openSearch();

            }

        }
    );

}


/* =====================================================
   CLICK OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    event => {

        const searchOverlay =
            document.getElementById(
                "searchOverlay"
            );

        const notificationOverlay =
            document.getElementById(
                "notificationOverlay"
            );


        if (
            event.target === searchOverlay
        ) {

            closeSearch();

        }


        if (
            event.target === notificationOverlay
        ) {

            closeNotifications();

        }

    }
);


/* =====================================================
   TOAST SYSTEM
===================================================== */

let toastTimer = null;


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


    if (
        !toast ||
        !toastTitle ||
        !toastMessage
    ) return;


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
            3500
        );

}


/* =====================================================
   CARD REVEAL ANIMATION
===================================================== */

function initializeCardAnimations() {

    const cards =
        document.querySelectorAll(
            ".panel, .quick-actions > button, .stat-card"
        );


    cards.forEach(
        (card, index) => {

            card.style.opacity = "0";

            card.style.transform =
                "translateY(12px)";


            card.style.transition =
                "opacity .5s ease, transform .5s ease";


            setTimeout(
                () => {

                    card.style.opacity =
                        "1";

                    card.style.transform =
                        "translateY(0)";

                },
                Math.min(index * 45, 500)
            );

        }
    );

}


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    /*
       FUTURE BACKEND:

       POST /api/auth/logout

       Then clear session/token.
    */

    localStorage.removeItem(
        "skillswapUser"
    );

    showToast(
        "Logged out",
        "Taking you back to SkillSwap..."
    );


    setTimeout(
        () => {

            window.location.href =
                "index.html";

        },
        900
    );

}


/* =====================================================
   FUTURE API LAYER
===================================================== */

/*

   When backend is ready, this layer can be connected.

   Example:

   async function loadDashboard() {

       const response =
           await fetch("/api/dashboard", {
               credentials: "include"
           });

       if (!response.ok) {
           throw new Error(
               "Unable to load dashboard"
           );
       }

       const data =
           await response.json();

       dashboardData.user =
           data.user;

       dashboardData.skills =
           data.skills;

       dashboardData.matches =
           data.matches;

       dashboardData.notifications =
           data.notifications;

       renderDashboard();
   }

*/


/* =====================================================
   FUTURE SECURE API HELPER
===================================================== */

/*

async function apiRequest(
    endpoint,
    options = {}
) {

    const response =
        await fetch(
            endpoint,
            {
                ...options,

                headers: {
                    "Content-Type":
                        "application/json",

                    ...options.headers
                },

                credentials: "include"
            }
        );


    if (response.status === 401) {

        window.location.href =
            "login.html";

        return;

    }


    if (!response.ok) {

        throw new Error(
            "API request failed"
        );

    }


    return response.json();

}

*/
