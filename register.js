/* =====================================================
   GLOBAL STATE
===================================================== */

let currentStep = 1;

const totalSteps = 4;

const userData = {

    name: "",

    username: "",

    email: "",

    password: "",

    path: "",

    teachSkills: [],

    learnSkills: [],

    learningPreference: "",

    features: []

};



/* =====================================================
   HOME
===================================================== */

function goHome() {

    window.location.href = "index.html";

}



/* =====================================================
   ELEMENTS
===================================================== */

const steps =
    document.querySelectorAll(".form-step");

const progressBar =
    document.getElementById("progressBar");

const stepLabel =
    document.getElementById("stepLabel");

const progressPercent =
    document.getElementById("progressPercent");

const progressDots =
    document.querySelectorAll(".progress-dot");



/* =====================================================
   UPDATE PROGRESS
===================================================== */

function updateProgress() {

    const percentage =
        (currentStep / totalSteps) * 100;

    progressBar.style.width =
        percentage + "%";

    progressPercent.textContent =
        Math.round(percentage) + "%";

    stepLabel.textContent =
        `Step ${currentStep} of ${totalSteps}`;


    progressDots.forEach(
        (dot, index) => {

            const dotStep = index + 1;

            dot.classList.remove(
                "active",
                "completed"
            );


            if (dotStep < currentStep) {

                dot.classList.add(
                    "completed"
                );

                dot.innerHTML =
                    '<i class="fa-solid fa-check"></i>';

            }


            else if (dotStep === currentStep) {

                dot.classList.add(
                    "active"
                );

                dot.textContent =
                    dotStep;

            }


            else {

                dot.textContent =
                    dotStep;

            }

        }
    );



    document.querySelectorAll(".path-item")
        .forEach(
            (item, index) => {

                item.classList.toggle(
                    "active",
                    index === currentStep - 1
                );

            }
        );

}



/* =====================================================
   SHOW STEP
===================================================== */

function showStep(step) {

    currentStep = step;


    steps.forEach(
        formStep => {

            formStep.classList.remove(
                "active"
            );

        }
    );


    const target =
        document.querySelector(
            `.form-step[data-step="${step}"]`
        );


    if (target) {

        target.classList.add(
            "active"
        );

    }


    updateProgress();

}



/* =====================================================
   VALIDATE STEP 1
===================================================== */

function validateStepOne() {

    let valid = true;


    const name =
        document.getElementById(
            "fullName"
        ).value.trim();


    const username =
        document.getElementById(
            "username"
        ).value.trim();


    const email =
        document.getElementById(
            "email"
        ).value.trim();


    const password =
        document.getElementById(
            "password"
        ).value;


    const confirm =
        document.getElementById(
            "confirmPassword"
        ).value;


    const terms =
        document.getElementById(
            "terms"
        ).checked;



    document.querySelectorAll(
        ".input-group small"
    ).forEach(
        error => {

            error.textContent = "";

        }
    );



    if (name.length < 2) {

        document.getElementById(
            "nameError"
        ).textContent =
            "Please enter your full name.";

        valid = false;

    }



    if (username.length < 3) {

        document.getElementById(
            "usernameError"
        ).textContent =
            "Username must contain at least 3 characters.";

        valid = false;

    }



    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email)
    ) {

        document.getElementById(
            "emailError"
        ).textContent =
            "Enter a valid email address.";

        valid = false;

    }



    if (password.length < 8) {

        showToast(
            "Password is too short",
            "Use at least 8 characters."
        );

        valid = false;

    }



    if (password !== confirm) {

        document.getElementById(
            "confirmError"
        ).textContent =
            "Passwords do not match.";

        valid = false;

    }



    if (!terms) {

        showToast(
            "One more thing",
            "Please accept the terms to continue."
        );

        valid = false;

    }



    if (valid) {

        userData.name = name;

        userData.username = username;

        userData.email = email;

        userData.password = password;

    }


    return valid;

}



/* =====================================================
   STEP 1 NEXT
===================================================== */

document
    .getElementById("stepOneNext")
    .addEventListener(
        "click",
        () => {

            if (validateStepOne()) {

                showStep(2);

            }

        }
    );



/* =====================================================
   PASSWORD TOGGLE
===================================================== */

const password =
    document.getElementById(
        "password"
    );

const togglePassword =
    document.getElementById(
        "togglePassword"
    );


togglePassword.addEventListener(
    "click",
    () => {

        const type =
            password.type === "password"
                ? "text"
                : "password";


        password.type = type;


        togglePassword.innerHTML =
            type === "password"
                ? '<i class="fa-regular fa-eye"></i>'
                : '<i class="fa-regular fa-eye-slash"></i>';

    }
);



/* =====================================================
   PASSWORD STRENGTH
===================================================== */

password.addEventListener(
    "input",
    () => {

        const value =
            password.value;

        const bars =
            document.querySelectorAll(
                ".strength-bars span"
            );

        const strengthText =
            document.getElementById(
                "strengthText"
            );


        let score = 0;


        if (value.length >= 8)
            score++;

        if (/[A-Z]/.test(value))
            score++;

        if (/[0-9]/.test(value))
            score++;

        if (/[^A-Za-z0-9]/.test(value))
            score++;


        bars.forEach(
            (bar, index) => {

                bar.style.background =
                    index < score
                        ? "#665be4"
                        : "#e8e8f0";

            }
        );


        const messages = [

            "Use 8+ characters",

            "Weak password",

            "Getting stronger",

            "Strong password",

            "Excellent password"

        ];


        strengthText.textContent =
            messages[score];

    }
);



/* =====================================================
   PATH SELECTION
===================================================== */

const choiceCards =
    document.querySelectorAll(
        ".choice-card"
    );


choiceCards.forEach(
    card => {

        card.addEventListener(
            "click",
            () => {

                choiceCards.forEach(
                    item => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                card.classList.add(
                    "selected"
                );


                userData.path =
                    card.dataset.choice;


                showToast(
                    "Perfect choice!",
                    getPathMessage(
                        userData.path
                    )
                );

            }
        );

    }
);



function getPathMessage(path) {

    if (path === "exchange") {

        return "We'll help you discover people who need your skills.";

    }

    if (path === "beginner") {

        return "We'll help you find a learning path and mentors.";

    }

    if (path === "both") {

        return "You'll get the complete SkillSwap experience.";

    }

    return "Challenges, contests and rankings are waiting for you.";

}



/* =====================================================
   STEP 2 NEXT
===================================================== */

document
    .getElementById("stepTwoNext")
    .addEventListener(
        "click",
        () => {

            if (!userData.path) {

                showToast(
                    "Choose your path",
                    "Tell us how you want to use SkillSwap."
                );

                return;

            }


            showStep(3);

        }
    );



/* =====================================================
   BACK BUTTONS
===================================================== */

document
    .querySelectorAll(
        ".back-button"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    showStep(
                        Number(
                            button.dataset.back
                        )
                    );

                }
            );

        }
    );



/* =====================================================
   SKILL SYSTEM
===================================================== */

function addSkill(
    inputId,
    containerId,
    array
) {

    const input =
        document.getElementById(
            inputId
        );

    const value =
        input.value.trim();


    if (!value)
        return;


    if (
        array.some(
            skill =>
                skill.toLowerCase() ===
                value.toLowerCase()
        )
    ) {

        input.value = "";

        return;

    }


    array.push(value);

    renderSkills(
        containerId,
        array
    );


    input.value = "";

}



/* =====================================================
   RENDER SKILLS
===================================================== */

function renderSkills(
    containerId,
    array
) {

    const container =
        document.getElementById(
            containerId
        );


    container.innerHTML = "";


    array.forEach(
        (skill, index) => {

            const chip =
                document.createElement(
                    "div"
                );


            chip.className =
                "skill-chip";


            chip.innerHTML = `

                <span>
                    ${escapeHTML(skill)}
                </span>

                <button
                    type="button"
                    data-index="${index}"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>

            `;


            chip.querySelector(
                "button"
            ).addEventListener(
                "click",
                () => {

                    array.splice(
                        index,
                        1
                    );

                    renderSkills(
                        containerId,
                        array
                    );

                }
            );


            container.appendChild(
                chip
            );

        }
    );

}



/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent = text;

    return div.innerHTML;

}



/* =====================================================
   TEACH SKILL
===================================================== */

document
    .getElementById("addTeachSkill")
    .addEventListener(
        "click",
        () => {

            addSkill(
                "teachSkillInput",
                "teachSkills",
                userData.teachSkills
            );

        }
    );



document
    .getElementById("teachSkillInput")
    .addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                addSkill(
                    "teachSkillInput",
                    "teachSkills",
                    userData.teachSkills
                );

            }

        }
    );



/* =====================================================
   LEARN SKILL
===================================================== */

document
    .getElementById("addLearnSkill")
    .addEventListener(
        "click",
        () => {

            addSkill(
                "learnSkillInput",
                "learnSkills",
                userData.learnSkills
            );

        }
    );



document
    .getElementById("learnSkillInput")
    .addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                addSkill(
                    "learnSkillInput",
                    "learnSkills",
                    userData.learnSkills
                );

            }

        }
    );



/* =====================================================
   POPULAR TEACH SKILLS
===================================================== */

document
    .querySelectorAll(
        "[data-skill]"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const skill =
                        button.dataset.skill;


                    if (
                        !userData.teachSkills
                            .includes(skill)
                    ) {

                        userData.teachSkills
                            .push(skill);

                        renderSkills(
                            "teachSkills",
                            userData.teachSkills
                        );

                    }

                }
            );

        }
    );



/* =====================================================
   POPULAR LEARN SKILLS
===================================================== */

document
    .querySelectorAll(
        "[data-learn]"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const skill =
                        button.dataset.learn;


                    if (
                        !userData.learnSkills
                            .includes(skill)
                    ) {

                        userData.learnSkills
                            .push(skill);

                        renderSkills(
                            "learnSkills",
                            userData.learnSkills
                        );

                    }

                }
            );

        }
    );



/* =====================================================
   STEP 3 NEXT
===================================================== */

document
    .getElementById("stepThreeNext")
    .addEventListener(
        "click",
        () => {

            if (
                userData.learnSkills.length === 0
            ) {

                showToast(
                    "Choose something to learn",
                    "Even complete beginners can choose a skill."
                );

                return;

            }


            showStep(4);

        }
    );



/* =====================================================
   LEARNING PREFERENCE
===================================================== */

const preferenceCards =
    document.querySelectorAll(
        ".preference-card"
    );


preferenceCards.forEach(
    card => {

        card.addEventListener(
            "click",
            () => {

                preferenceCards.forEach(
                    item => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                card.classList.add(
                    "selected"
                );


                userData.learningPreference =
                    card.dataset.preference;

            }
        );

    }
);



/* =====================================================
   FEATURES
===================================================== */

document
    .querySelectorAll(
        ".feature-check input"
    )
    .forEach(
        checkbox => {

            checkbox.addEventListener(
                "change",
                () => {

                    userData.features =
                        Array.from(
                            document.querySelectorAll(
                                ".feature-check input:checked"
                            )
                        ).map(
                            item =>
                                item.value
                        );

                }
            );

        }
    );



/* =====================================================
   CREATE ACCOUNT
===================================================== */

document
    .getElementById("createAccount")
    .addEventListener(
        "click",
        () => {

            const button =
                document.getElementById(
                    "createAccount"
                );


            if (
                !userData.learningPreference
            ) {

                showToast(
                    "Choose your learning style",
                    "Pick the experience that suits you."
                );

                return;

            }


            button.disabled = true;

            button.innerHTML = `

                <i class="fa-solid fa-circle-notch fa-spin"></i>

                Creating your SkillSwap...

            `;


            setTimeout(
                () => {

                    saveUser();

                    showSuccess();

                },
                1200
            );

        }
    );



/* =====================================================
   SAVE USER
===================================================== */

function saveUser() {

    const savedUser = {

        ...userData,

        createdAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        "skillswapUser",
        JSON.stringify(savedUser)
    );

}



/* =====================================================
   SUCCESS SCREEN
===================================================== */

function showSuccess() {

    document
        .querySelector(".progress-area")
        .style.display = "none";


    document
        .querySelectorAll(".form-step")
        .forEach(
            step => {

                step.style.display =
                    "none";

            }
        );


    document
        .querySelector(".login-prompt")
        .style.display = "none";


    const success =
        document.getElementById(
            "successScreen"
        );


    success.classList.add(
        "active"
    );


    const firstLetter =
        userData.name
            .charAt(0)
            .toUpperCase();


    document.getElementById(
        "previewAvatar"
    ).textContent =
        firstLetter;


    document.getElementById(
        "previewName"
    ).textContent =
        userData.name;


    document.getElementById(
        "previewPath"
    ).textContent =
        getProfilePathText();


    showToast(
        "Account created!",
        "Welcome to SkillSwap."
    );

}



/* =====================================================
   PROFILE PATH TEXT
===================================================== */

function getProfilePathText() {

    switch (
        userData.path
    ) {

        case "exchange":

            return "Skill Exchanger";

        case "beginner":

            return "Complete Beginner";

        case "both":

            return "Learner + Skill Exchanger";

        case "challenge":

            return "Challenge Explorer";

        default:

            return "SkillSwap Member";

    }

}



/* =====================================================
   TOAST
===================================================== */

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
        "toastText"
    ).textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        3000
    );

}



/* =====================================================
   ENTER KEY SUPPORT
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            document
                .querySelectorAll(
                    ".toast.show"
                )
                .forEach(
                    toast => {

                        toast.classList.remove(
                            "show"
                        );

                    }
                );

        }

    }
);



/* =====================================================
   INITIALIZE
===================================================== */

updateProgress();
