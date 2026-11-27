/* =========================================================
   SKILLSWAP LOGIN JAVASCRIPT
========================================================= */


/* ================= ELEMENTS ================= */

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const togglePassword =
    document.getElementById("togglePassword");

const loginButton =
    document.getElementById("loginButton");

const formMessage =
    document.getElementById("formMessage");

const toast =
    document.getElementById("toast");

const toastText =
    document.getElementById("toastText");

const journeyCards =
    document.querySelectorAll(".journey-card");


/* =========================================================
   PASSWORD SHOW / HIDE
========================================================= */

togglePassword.addEventListener("click", () => {

    const isPassword =
        passwordInput.type === "password";

    passwordInput.type =
        isPassword ? "text" : "password";

    togglePassword.innerHTML = isPassword
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';

    togglePassword.setAttribute(
        "aria-label",
        isPassword
            ? "Hide password"
            : "Show password"
    );

});


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function validateEmail() {

    const email =
        emailInput.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (email === "") {

        emailError.textContent =
            "Please enter your email address.";

        emailInput.parentElement
            .classList.add("error");

        return false;
    }


    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        emailInput.parentElement
            .classList.add("error");

        return false;
    }


    emailError.textContent = "";

    emailInput.parentElement
        .classList.remove("error");

    emailInput.parentElement
        .classList.add("success");

    return true;
}


/* =========================================================
   PASSWORD VALIDATION
========================================================= */

function validatePassword() {

    const password =
        passwordInput.value;


    if (password === "") {

        passwordError.textContent =
            "Please enter your password.";

        passwordInput.parentElement
            .classList.add("error");

        return false;
    }


    if (password.length < 6) {

        passwordError.textContent =
            "Password must contain at least 6 characters.";

        passwordInput.parentElement
            .classList.add("error");

        return false;
    }


    passwordError.textContent = "";

    passwordInput.parentElement
        .classList.remove("error");

    passwordInput.parentElement
        .classList.add("success");

    return true;
}


/* =========================================================
   LIVE VALIDATION
========================================================= */

emailInput.addEventListener(
    "blur",
    validateEmail
);

passwordInput.addEventListener(
    "blur",
    validatePassword
);

emailInput.addEventListener(
    "input",
    () => {

        emailInput.parentElement
            .classList.remove("error");

        emailError.textContent = "";

    }
);

passwordInput.addEventListener(
    "input",
    () => {

        passwordInput.parentElement
            .classList.remove("error");

        passwordError.textContent = "";

    }
);


/* =========================================================
   JOURNEY SELECTION
========================================================= */

let selectedJourney = null;


journeyCards.forEach(card => {

    card.addEventListener("click", () => {

        journeyCards.forEach(item => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedJourney =
            card.dataset.journey;

        showToast(
            getJourneyMessage(selectedJourney)
        );

    });

});


function getJourneyMessage(journey) {

    if (journey === "exchange") {

        return "Your journey: Skill Exchange 🔄";

    }

    if (journey === "learn") {

        return "Your journey: Learn & Grow 🌱";

    }

    if (journey === "challenge") {

        return "Your journey: Challenge Yourself 🏆";

    }

    return "";

}


/* =========================================================
   LOGIN
========================================================= */

loginForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const validEmail =
        validateEmail();

    const validPassword =
        validatePassword();


    if (!validEmail || !validPassword) {

        showFormMessage(
            "Please correct the highlighted fields.",
            "error"
        );

        return;
    }


    startLogin();


});


/* =========================================================
   LOGIN LOADING
========================================================= */

function startLogin() {

    loginButton.disabled = true;

    loginButton.querySelector(".button-text")
        .style.display = "none";

    loginButton.querySelector(".button-arrow")
        .style.display = "none";

    loginButton.querySelector(".button-loader")
        .style.display = "inline-block";


    showFormMessage(
        "Checking your SkillSwap account...",
        "success"
    );


    /*
       Temporary frontend simulation.

       Later backend authentication will replace this.
    */

    setTimeout(() => {

        loginButton.disabled = false;

        loginButton.querySelector(".button-text")
            .style.display = "inline";

        loginButton.querySelector(".button-arrow")
            .style.display = "inline";

        loginButton.querySelector(".button-loader")
            .style.display = "none";


        showToast(
            "Login successful! Welcome back 👋"
        );

            window.location.href =
                "dashboard.html";

    }, 1500);

}


/* =========================================================
   FORM MESSAGE
========================================================= */

function showFormMessage(message, type) {

    formMessage.textContent =
        message;

    formMessage.className =
        "form-message " + type;

}


/* =========================================================
   TOAST
========================================================= */

function showToast(message) {

    toastText.textContent =
        message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* =========================================================
   FORGOT PASSWORD
========================================================= */

document
    .getElementById("forgotPassword")
    .addEventListener("click", (event) => {

        event.preventDefault();

        showToast(
            "Password recovery will be available soon."
        );

    });


/* =========================================================
   HOME NAVIGATION
========================================================= */

function goHome() {

    window.location.href =
        "index.html";

}


/* =========================================================
   KEYBOARD EXPERIENCE
========================================================= */

passwordInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            loginForm.requestSubmit();

        }

    }
);
