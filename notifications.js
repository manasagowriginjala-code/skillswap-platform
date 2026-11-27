
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const notificationList =
        document.getElementById("notificationList");

    const notifications =
        [...document.querySelectorAll(".notification")];

    const searchInput =
        document.getElementById("notificationSearch");

    const clearSearch =
        document.getElementById("clearSearch");

    const markAllBtn =
        document.getElementById("markAllBtn");

    const clearAllBtn =
        document.getElementById("clearAllBtn");

    const emptyState =
        document.getElementById("emptyState");

    const resetBtn =
        document.getElementById("resetNotifications");

    const filters =
        document.querySelectorAll(".filter");


    /* =====================================================
       LOCAL STORAGE
    ===================================================== */

    const STORAGE_KEY =
        "skillswap_notification_state";


    let savedState =
        JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || {};


    /* =====================================================
       TOAST
    ===================================================== */

    const toast =
        document.getElementById("toast");

    const toastTitle =
        document.getElementById("toastTitle");

    const toastMessage =
        document.getElementById("toastMessage");


    function showToast(title, message) {

        toastTitle.textContent = title;
        toastMessage.textContent = message;

        toast.classList.add("show");

        clearTimeout(window.toastTimer);

        window.toastTimer =
            setTimeout(() => {

                toast.classList.remove("show");

            }, 2800);

    }


    /* =====================================================
       LOAD SAVED STATE
    ===================================================== */

    notifications.forEach(notification => {

        const id =
            notification.dataset.id;

        if (
            savedState[id] === "read"
        ) {

            setRead(notification);

        }

    });


    /* =====================================================
       READ / UNREAD
    ===================================================== */

    function setRead(notification) {

        notification.classList.remove("unread");

        notification.dataset.read = "true";

        const id =
            notification.dataset.id;

        savedState[id] = "read";

        saveState();

    }


    function setUnread(notification) {

        notification.classList.add("unread");

        notification.dataset.read = "false";

        const id =
            notification.dataset.id;

        delete savedState[id];

        saveState();

    }


    function saveState() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedState)
        );

    }


    /* =====================================================
       UPDATE COUNTERS
    ===================================================== */

    function updateCounters() {

        const unread =
            notifications.filter(
                n => n.classList.contains("unread")
            ).length;


        const matches =
            notifications.filter(
                n => n.dataset.type === "match"
            ).length;


        const sessions =
            notifications.filter(
                n => n.dataset.type === "session"
            ).length;


        const activity =
            notifications.length;


        document.getElementById(
            "headerUnreadCount"
        ).textContent = unread;


        document.getElementById(
            "unreadStat"
        ).textContent = unread;


        document.getElementById(
            "matchStat"
        ).textContent = matches;


        document.getElementById(
            "sessionStat"
        ).textContent = sessions;


        document.getElementById(
            "activityStat"
        ).textContent = activity;

    }


    /* =====================================================
       NOTIFICATION CLICK
    ===================================================== */

    notifications.forEach(notification => {

        notification.addEventListener(
            "click",
            event => {

                /*
                   If user clicks the check button,
                   don't navigate.
                */

                if (
                    event.target.closest(".read-btn")
                ) {
                    return;
                }


                const link =
                    notification.dataset.link;


                setRead(notification);


                if (link) {

                    window.location.href =
                        link;

                }

            }
        );

    });


    /* =====================================================
       INDIVIDUAL READ BUTTON
    ===================================================== */

    document
        .querySelectorAll(".read-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.stopPropagation();


                    const notification =
                        button.closest(".notification");


                    if (
                        notification.classList.contains(
                            "unread"
                        )
                    ) {

                        setRead(notification);

                        button.title =
                            "Mark as unread";

                        showToast(
                            "Marked as read",
                            "Notification updated."
                        );

                    }

                    else {

                        setUnread(notification);

                        button.title =
                            "Mark as read";

                        showToast(
                            "Marked as unread",
                            "Notification returned to unread."
                        );

                    }


                    updateCounters();

                    applyFilters();

                }
            );

        });


    /* =====================================================
       MARK ALL AS READ
    ===================================================== */

    markAllBtn.addEventListener(
        "click",
        () => {

            let changed = false;


            notifications.forEach(
                notification => {

                    if (
                        notification.classList.contains(
                            "unread"
                        )
                    ) {

                        setRead(notification);

                        changed = true;

                    }

                }
            );


            updateCounters();

            applyFilters();


            showToast(
                changed
                    ? "All caught up"
                    : "Already up to date",

                changed
                    ? "All notifications marked as read."
                    : "There are no unread notifications."
            );

        }
    );


    /* =====================================================
       SEARCH
    ===================================================== */

    searchInput.addEventListener(
        "input",
        () => {

            clearSearch.style.display =
                searchInput.value
                    ? "block"
                    : "none";

            applyFilters();

        }
    );


    clearSearch.addEventListener(
        "click",
        () => {

            searchInput.value = "";

            clearSearch.style.display =
                "none";

            applyFilters();

            searchInput.focus();

        }
    );


    /* =====================================================
       FILTERS
    ===================================================== */

    let activeFilter = "all";


    filters.forEach(filter => {

        filter.addEventListener(
            "click",
            () => {

                filters.forEach(
                    item =>
                        item.classList.remove("active")
                );

                filter.classList.add("active");

                activeFilter =
                    filter.dataset.filter;

                applyFilters();

            }
        );

    });


    /* =====================================================
       APPLY FILTER + SEARCH
    ===================================================== */

    function applyFilters() {

        const query =
            searchInput.value
                .toLowerCase()
                .trim();


        let visibleCount = 0;


        notifications.forEach(
            notification => {

                const type =
                    notification.dataset.type;

                const text =
                    notification.textContent
                        .toLowerCase();


                let filterMatch = true;


                /* FILTER */

                if (
                    activeFilter === "unread"
                ) {

                    filterMatch =
                        notification.classList.contains(
                            "unread"
                        );

                }

                else if (
                    activeFilter !== "all"
                ) {

                    filterMatch =
                        type === activeFilter;

                }


                /* SEARCH */

                const searchMatch =
                    !query ||
                    text.includes(query);


                const visible =
                    filterMatch &&
                    searchMatch;


                notification.style.display =
                    visible
                        ? "flex"
                        : "none";


                if (visible) {
                    visibleCount++;
                }

            }
        );


        emptyState.style.display =
            visibleCount === 0
                ? "block"
                : "none";

    }


    /* =====================================================
       CLEAR ALL
    ===================================================== */

    clearAllBtn.addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Clear all notifications?"
                );


            if (!confirmed) return;


            notifications.forEach(
                notification => {

                    notification.style.display =
                        "none";

                }
            );


            Object.keys(savedState)
                .forEach(
                    key =>
                        delete savedState[key]
                );


            saveState();


            emptyState.style.display =
                "block";


            showToast(
                "Notifications cleared",
                "Your notification center is empty."
            );


            updateCounters();

        }
    );


    /* =====================================================
       RESET / SHOW ALL
    ===================================================== */

    resetBtn.addEventListener(
        "click",
        () => {

            searchInput.value = "";

            clearSearch.style.display =
                "none";


            activeFilter = "all";


            filters.forEach(
                filter => {

                    filter.classList.toggle(
                        "active",
                        filter.dataset.filter === "all"
                    );

                }
            );


            applyFilters();

        }
    );


    /* =====================================================
       DEMO: NEW NOTIFICATION
       Backend later can call this function.
    ===================================================== */

    window.addSkillSwapNotification =
        function ({
            id,
            type = "message",
            title,
            message,
            time = "Just now",
            link = "#"
        }) {

            if (!id || !title || !message) {
                return;
            }


            const notification =
                document.createElement("article");


            notification.className =
                "notification unread";


            notification.dataset.id = id;
            notification.dataset.type = type;
            notification.dataset.read = "false";
            notification.dataset.link = link;


            const iconMap = {

                match:
                    "fa-bullseye",

                message:
                    "fa-message",

                session:
                    "fa-calendar-check",

                challenge:
                    "fa-trophy",

                mentor:
                    "fa-user-graduate"

            };


            const iconClass =
                iconMap[type] ||
                "fa-bell";


            notification.innerHTML = `

                <div class="notification-icon ${type}-icon">

                    <i class="fa-solid ${iconClass}"></i>

                </div>

                <div class="notification-content">

                    <div class="notification-top">

                        <strong>
                            ${escapeHTML(title)}
                        </strong>

                        <time>
                            ${escapeHTML(time)}
                        </time>

                    </div>

                    <p>
                        ${escapeHTML(message)}
                    </p>

                </div>

                <button
                    class="read-btn"
                    title="Mark as read"
                >
                    <i class="fa-solid fa-check"></i>
                </button>

                <span class="unread-dot"></span>

            `;


            notificationList.prepend(
                notification
            );


            notifications.push(
                notification
            );


            attachNotificationEvents(
                notification
            );


            updateCounters();

            applyFilters();


            showToast(
                "New notification",
                title
            );

        };


    /* =====================================================
       DYNAMIC EVENT BINDING
    ===================================================== */

    function attachNotificationEvents(
        notification
    ) {

        notification.addEventListener(
            "click",
            event => {

                if (
                    event.target.closest(".read-btn")
                ) {
                    return;
                }


                const link =
                    notification.dataset.link;


                setRead(notification);


                if (link) {

                    window.location.href =
                        link;

                }

            }
        );


        const readButton =
            notification.querySelector(
                ".read-btn"
            );


        readButton.addEventListener(
            "click",
            event => {

                event.stopPropagation();


                if (
                    notification.classList.contains(
                        "unread"
                    )
                ) {

                    setRead(notification);

                    showToast(
                        "Marked as read",
                        "Notification updated."
                    );

                }

                else {

                    setUnread(notification);

                    showToast(
                        "Marked as unread",
                        "Notification updated."
                    );

                }


                updateCounters();

                applyFilters();

            }
        );

    }


    /* =====================================================
       SECURITY
    ===================================================== */

    function escapeHTML(text) {

        const div =
            document.createElement("div");

        div.textContent =
            text;

        return div.innerHTML;

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateCounters();

    applyFilters();

});

