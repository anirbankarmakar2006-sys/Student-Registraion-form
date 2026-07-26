/* ==========================================================
   STUDENT ADMISSION PORTAL
   SCRIPT.JS
   PART - 1
========================================================== */

"use strict";

/* ==========================================================
   GLOBAL VARIABLES
========================================================== */

let generatedCaptcha = "";
let generatedEmailOTP = "";
let generatedMobileOTP = "";

let emailVerified = false;
let mobileVerified = false;

/* ==========================================================
   SHORTCUT FUNCTIONS
========================================================== */

const $ = (id) => document.getElementById(id);

function page(fileName) {
    return window.location.pathname.toLowerCase().includes(fileName);
}

/* ==========================================================
   RANDOM NUMBER
========================================================== */

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* ==========================================================
   RANDOM STRING
========================================================== */

function randomString(length = 6) {

    const chars =
        "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

    let text = "";

    for (let i = 0; i < length; i++) {

        text += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );

    }

    return text;

}

/* ==========================================================
   CAPTCHA
========================================================== */

function generateCaptcha() {

    generatedCaptcha = randomString(6);

    const box = $("captchaDisplay");

    if (box) {

        box.value = generatedCaptcha;

    }

}

function validateCaptcha() {

    const input = $("captchaInput");

    if (!input) return true;

    if (input.value.trim() !== generatedCaptcha) {

        alert("Invalid Captcha.");

        generateCaptcha();

        input.value = "";

        input.focus();

        return false;

    }

    return true;

}

/* ==========================================================
   PASSWORD VISIBILITY
========================================================== */

function setupPasswordToggle() {

    const password = $("password");
    const toggle = $("togglePassword");

    if (!password || !toggle) return;

    toggle.addEventListener("click", function () {

        if (password.type === "password") {

            password.type = "text";
            toggle.textContent = "Hide";

        } else {

            password.type = "password";
            toggle.textContent = "Show";

        }

    });

}

/* ==========================================================
   PASSWORD STRENGTH
========================================================== */

function updatePasswordStrength() {

    const password = $("password");
    const bar = $("strengthBar");
    const text = $("strengthText");

    if (!password || !bar || !text) return;

    password.addEventListener("input", function () {

        const value = password.value;

        let score = 0;

        if (value.length >= 8) score++;
        if (/[A-Z]/.test(value)) score++;
        if (/[a-z]/.test(value)) score++;
        if (/[0-9]/.test(value)) score++;
        if (/[^A-Za-z0-9]/.test(value)) score++;

        switch (score) {

            case 0:
            case 1:
                bar.style.width = "20%";
                bar.style.background = "#d32f2f";
                text.textContent = "Very Weak";
                break;

            case 2:
                bar.style.width = "40%";
                bar.style.background = "#ef6c00";
                text.textContent = "Weak";
                break;

            case 3:
                bar.style.width = "60%";
                bar.style.background = "#fbc02d";
                text.textContent = "Medium";
                break;

            case 4:
                bar.style.width = "80%";
                bar.style.background = "#43a047";
                text.textContent = "Strong";
                break;

            case 5:
                bar.style.width = "100%";
                bar.style.background = "#2e7d32";
                text.textContent = "Very Strong";
                break;

        }

    });

}

/* ==========================================================
   LOCAL STORAGE
========================================================== */

function saveData(key, data) {

    localStorage.setItem(key, JSON.stringify(data));

}

function loadData(key) {

    const value = localStorage.getItem(key);

    return value ? JSON.parse(value) : null;

}

/* ==========================================================
   VALIDATION
========================================================== */

function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

function isValidMobile(number) {

    return /^[6-9][0-9]{9}$/.test(number);

}

/* ==========================================================
   OTP GENERATION (DEMO)
========================================================== */

function generateOTP() {

    return String(randomNumber(100000, 999999));

}

/* ==========================================================
   DATE
========================================================== */

function todayDate() {

    return new Date().toLocaleDateString();

}

/* ==========================================================
   APPLICATION ID
========================================================== */

function generateApplicationID() {

    return "APP" +
        Date.now().toString().slice(-6) +
        randomNumber(100, 999);

}

/* ==========================================================
   INITIALIZATION
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    setupPasswordToggle();

    updatePasswordStrength();

    generateCaptcha();

    const refresh = $("refreshCaptcha");

    if (refresh) {

        refresh.addEventListener("click", generateCaptcha);

    }

});

/* ==========================================================
   STUDENT ADMISSION PORTAL
   SCRIPT.JS
   PART - 2
   REGISTRATION PAGE
========================================================== */

/* ==========================================================
   REGISTRATION INITIALIZATION
========================================================== */

function initRegistrationPage() {

    const form = $("registerForm");

    if (!form) return;

    generateCaptcha();

    const refresh = $("refreshCaptcha");

    if (refresh) {

        refresh.addEventListener("click", generateCaptcha);

    }

    setupPasswordToggle();

    updatePasswordStrength();

    form.addEventListener("submit", registerStudent);

}

/* ==========================================================
   REGISTER STUDENT
========================================================== */

function registerStudent(event) {

    event.preventDefault();

    if (!validateRegistrationForm()) {

        return;

    }

    const student = {

        studentName: $("studentName").value.trim(),

        username: $("username").value.trim(),

        email: $("email").value.trim(),

        mobile: $("mobile").value.trim(),

        password: $("password").value,

        registerDate: todayDate()

    };

    let users = loadData("users") || [];

    const usernameExists = users.some(user =>
        user.username.toLowerCase() === student.username.toLowerCase()
    );

    if (usernameExists) {

        alert("Username already exists.");

        return;

    }

    const emailExists = users.some(user =>
        user.email.toLowerCase() === student.email.toLowerCase()
    );

    if (emailExists) {

        alert("Email ID already registered.");

        return;

    }

    const mobileExists = users.some(user =>
        user.mobile === student.mobile
    );

    if (mobileExists) {

        alert("Mobile number already registered.");

        return;

    }

    users.push(student);

    saveData("users", users);

    localStorage.setItem("registeredUser", student.username);

    alert("Registration Successful!");

    window.location.href = "login.html";

}

/* ==========================================================
   REGISTRATION VALIDATION
========================================================== */

function validateRegistrationForm() {

    const studentName = $("studentName").value.trim();

    const username = $("username").value.trim();

    const email = $("email").value.trim();

    const mobile = $("mobile").value.trim();

    const password = $("password").value;

    const confirmPassword = $("confirmPassword").value;

    const terms = $("terms");

    if (studentName.length < 3) {

        alert("Please enter a valid student name.");

        return false;

    }

    if (username.length < 4) {

        alert("Username should contain at least 4 characters.");

        return false;

    }

    if (!isValidEmail(email)) {

        alert("Please enter a valid email address.");

        return false;

    }

    if (!isValidMobile(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return false;

    }

    if (password.length < 8) {

        alert("Password must contain at least 8 characters.");

        return false;

    }

    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return false;

    }

    if (!validateCaptcha()) {

        return false;

    }

    if (!terms.checked) {

        alert("Please accept the Terms & Conditions.");

        return false;

    }

    return true;

}

/* ==========================================================
   RESET FORM
========================================================== */

function clearRegistrationForm() {

    const form = $("registerForm");

    if (!form) return;

    form.reset();

    generateCaptcha();

    const bar = $("strengthBar");

    const text = $("strengthText");

    if (bar) {

        bar.style.width = "0%";

    }

    if (text) {

        text.textContent = "Password Strength";

    }

}

/* ==========================================================
   AUTO COMPLETE OFF
========================================================== */

function disableAutoComplete() {

    const fields = document.querySelectorAll("input");

    fields.forEach(field => {

        field.setAttribute("autocomplete", "off");

    });

}

/* ==========================================================
   PAGE LOAD
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    if (page("index.html")) {

        initRegistrationPage();

        disableAutoComplete();

    }

});

/* ==========================================================
   STUDENT ADMISSION PORTAL
   SCRIPT.JS
   PART - 3
   LOGIN PAGE
========================================================== */

/* ==========================================================
   LOGIN INITIALIZATION
========================================================== */

function initLoginPage() {

    const form = $("loginForm");

    if (!form) return;

    generateCaptcha();

    const refresh = $("refreshCaptcha");

    if (refresh) {

        refresh.addEventListener("click", generateCaptcha);

    }

    setupPasswordToggle();

    form.addEventListener("submit", loginStudent);

    loadRememberedUser();

}

/* ==========================================================
   LOGIN
========================================================== */

function loginStudent(event) {

    event.preventDefault();

    const username = $("username").value.trim();

    const password = $("password").value;

    if (username === "") {

        alert("Please enter your username.");

        return;

    }

    if (password === "") {

        alert("Please enter your password.");

        return;

    }

    if (!validateCaptcha()) {

        return;

    }

    const users = loadData("users") || [];

    const user = users.find(function (item) {

        return item.username === username &&
               item.password === password;

    });

    if (!user) {

        alert("Invalid Username or Password.");

        generateCaptcha();

        $("captchaInput").value = "";

        return;

    }

    /* Save Login Session */

    saveData("currentUser", user);

    localStorage.setItem("isLoggedIn", "true");

    /* Remember Me */

    if ($("remember") && $("remember").checked) {

        localStorage.setItem("rememberUsername", username);

    } else {

        localStorage.removeItem("rememberUsername");

    }

    alert("Login Successful!");

    window.location.href = "application.html";

}

/* ==========================================================
   LOAD REMEMBERED USER
========================================================== */

function loadRememberedUser() {

    const username = localStorage.getItem("rememberUsername");

    if (!username) return;

    if ($("username")) {

        $("username").value = username;

    }

    if ($("remember")) {

        $("remember").checked = true;

    }

}

/* ==========================================================
   LOGOUT
========================================================== */

function logoutUser() {

    localStorage.removeItem("isLoggedIn");

    localStorage.removeItem("currentUser");

    window.location.href = "login.html";

}

/* ==========================================================
   LOGIN CHECK
========================================================== */

function checkLogin() {

    const loggedIn = localStorage.getItem("isLoggedIn");

    if (loggedIn !== "true") {

        alert("Please login first.");

        window.location.href = "login.html";

    }

}

/* ==========================================================
   FORGOT PASSWORD (Demo)
========================================================== */

function forgotPassword() {

    alert(
        "Forgot Password feature requires backend support.\n\n" +
        "This HTML/CSS/JavaScript demo cannot send password reset emails."
    );

}

/* ==========================================================
   BIND FORGOT PASSWORD
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const forgot = document.querySelector(".forgot-password");

    if (forgot) {

        forgot.addEventListener("click", function (e) {

            e.preventDefault();

            forgotPassword();

        });

    }

});

/* ==========================================================
   LOGIN PAGE LOAD
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    if (page("login.html")) {

        initLoginPage();

    }

});

/* ==========================================================
   STUDENT ADMISSION PORTAL
   SCRIPT.JS
   PART - 4
   APPLICATION PAGE
========================================================== */

/* ==========================================================
   INITIALIZE APPLICATION PAGE
========================================================== */

function initApplicationPage() {

    checkLogin();

    loadApplicationUser();

    bindApplicationEvents();

    updateProgress();

}

/* ==========================================================
   LOAD REGISTERED USER
========================================================== */

function loadApplicationUser() {

    const user = loadData("currentUser");

    if (!user) return;

    if ($("studentName")) $("studentName").value = user.studentName || "";
    if ($("email")) $("email").value = user.email || "";
    if ($("mobile")) $("mobile").value = user.mobile || "";

    if ($("emailVerify")) $("emailVerify").value = user.email || "";
    if ($("mobileVerify")) $("mobileVerify").value = user.mobile || "";

}

/* ==========================================================
   AGE CALCULATION
========================================================== */

function calculateAge() {

    const dob = $("dob");

    if (!dob || !dob.value) return;

    const birthDate = new Date(dob.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month =
        today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {

        age--;

    }

    if ($("age")) {

        $("age").value = age;

    }

}

/* ==========================================================
   SAME ADDRESS
========================================================== */

function copyAddress() {

    const check = $("sameAddress");

    if (!check) return;

    if (check.checked) {

        $("permanentAddress").value =
            $("presentAddress").value;

    }

}

/* ==========================================================
   PROGRESS BAR
========================================================== */

function updateProgress() {

    const form = $("applicationForm");

    if (!form) return;

    const controls =
        form.querySelectorAll("input,select,textarea");

    let total = 0;
    let filled = 0;

    controls.forEach(function (field) {

        if (
            field.type === "button" ||
            field.type === "submit" ||
            field.type === "reset" ||
            field.type === "file"
        ) return;

        total++;

        if (field.value.trim() !== "") {

            filled++;

        }

    });

    const percent =
        Math.round((filled / total) * 100);

    if ($("progressFill")) {

        $("progressFill").style.width =
            percent + "%";

    }

    if ($("progressText")) {

        $("progressText").textContent =
            percent + "% Completed";

    }

}

/* ==========================================================
   EMAIL OTP
========================================================== */

function sendEmailOTP() {

    generatedEmailOTP = generateOTP();

    alert(
        "Demo Email OTP : " +
        generatedEmailOTP
    );

}

function verifyEmailOTP() {

    const otp = $("emailOTP").value.trim();

    if (otp === generatedEmailOTP) {

        emailVerified = true;

        $("emailOTPStatus").textContent =
            "Email Verified Successfully";

        $("emailOTPStatus").classList.add("verified");

        checkOTPStatus();

    } else {

        alert("Invalid Email OTP");

    }

}

/* ==========================================================
   MOBILE OTP
========================================================== */

function sendMobileOTP() {

    generatedMobileOTP = generateOTP();

    alert(
        "Demo Mobile OTP : " +
        generatedMobileOTP
    );

}

function verifyMobileOTP() {

    const otp = $("mobileOTP").value.trim();

    if (otp === generatedMobileOTP) {

        mobileVerified = true;

        $("mobileOTPStatus").textContent =
            "Mobile Number Verified Successfully";

        $("mobileOTPStatus").classList.add("verified");

        checkOTPStatus();

    } else {

        alert("Invalid Mobile OTP");

    }

}

/* ==========================================================
   ENABLE SUBMIT
========================================================== */

function checkOTPStatus() {

    if (
        emailVerified &&
        mobileVerified &&
        $("submitBtn")
    ) {

        $("submitBtn").disabled = false;

    }

}

/* ==========================================================
   AUTO SAVE
========================================================== */

function autoSaveApplication() {

    const form = $("applicationForm");

    if (!form) return;

    const data = {};

    form.querySelectorAll("input,select,textarea")
        .forEach(function (field) {

            if (field.type !== "file") {

                data[field.id] = field.value;

            }

        });

    saveData("applicationDraft", data);

}

/* ==========================================================
   LOAD DRAFT
========================================================== */

function loadDraft() {

    const draft =
        loadData("applicationDraft");

    if (!draft) return;

    Object.keys(draft).forEach(function (key) {

        if ($(key)) {

            $(key).value = draft[key];

        }

    });

}

/* ==========================================================
   EVENTS
========================================================== */

function bindApplicationEvents() {

    if ($("dob"))
        $("dob").addEventListener(
            "change",
            calculateAge
        );

    if ($("sameAddress"))
        $("sameAddress").addEventListener(
            "change",
            copyAddress
        );

    if ($("presentAddress"))
        $("presentAddress").addEventListener(
            "keyup",
            copyAddress
        );

    if ($("sendEmailOTP"))
        $("sendEmailOTP").addEventListener(
            "click",
            sendEmailOTP
        );

    if ($("verifyEmailOTP"))
        $("verifyEmailOTP").addEventListener(
            "click",
            verifyEmailOTP
        );

    if ($("sendMobileOTP"))
        $("sendMobileOTP").addEventListener(
            "click",
            sendMobileOTP
        );

    if ($("verifyMobileOTP"))
        $("verifyMobileOTP").addEventListener(
            "click",
            verifyMobileOTP
        );

    const form = $("applicationForm");

    if (form) {

        form.addEventListener(
            "input",
            function () {

                updateProgress();

                autoSaveApplication();

            }

        );

    }

    loadDraft();

}

/* ==========================================================
   PAGE LOAD
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    if (page("application.html")) {

        initApplicationPage();

    }

});

/* ==========================================================
   STUDENT ADMISSION PORTAL
   SCRIPT.JS
   PART - 5 (FINAL)
========================================================== */

/* ==========================================================
   SUBMIT APPLICATION
========================================================== */

function submitApplication(event) {

    event.preventDefault();

    if (!emailVerified || !mobileVerified) {

        alert("Please verify both Email and Mobile OTP before submitting.");

        return;

    }

    const form = $("applicationForm");

    if (!form) return;

    const applicationData = {};

    form.querySelectorAll("input, select, textarea").forEach(function (field) {

        if (field.type === "file") {

            applicationData[field.id] =
                field.files.length ? field.files[0].name : "";

        } else if (field.type === "checkbox") {

            applicationData[field.id] = field.checked;

        } else {

            applicationData[field.id] = field.value.trim();

        }

    });

    const currentUser = loadData("currentUser") || {};

    applicationData.studentName =
        applicationData.studentName || currentUser.studentName || "";

    applicationData.username =
        currentUser.username || "";

    applicationData.email =
        applicationData.email || currentUser.email || "";

    applicationData.mobile =
        applicationData.mobile || currentUser.mobile || "";

    applicationData.applicationId = generateApplicationID();

    applicationData.submissionDate =
        new Date().toLocaleString();

    applicationData.emailVerified = true;

    applicationData.mobileVerified = true;

    saveData("applicationData", applicationData);

    localStorage.removeItem("applicationDraft");

    alert("Application Submitted Successfully!");

    window.location.href = "success.html";

}

/* ==========================================================
   SAVE DRAFT
========================================================== */

function saveDraft() {

    autoSaveApplication();

    alert("Draft Saved Successfully.");

}

/* ==========================================================
   RESET FORM
========================================================== */

function resetApplicationForm() {

    const confirmReset =
        confirm("Are you sure you want to reset the form?");

    if (!confirmReset) return;

    localStorage.removeItem("applicationDraft");

    location.reload();

}

/* ==========================================================
   SUCCESS PAGE
========================================================== */

function loadSuccessPage() {

    const data = loadData("applicationData");

    if (!data) return;

    const fields = {

        applicationId: data.applicationId,

        studentName: data.studentName,

        username: data.username,

        email: data.email,

        mobile: data.mobile,

        course: data.course,

        department: data.department,

        session: data.session,

        submissionDate: data.submissionDate

    };

    Object.keys(fields).forEach(function (key) {

        if ($(key)) {

            $(key).textContent = fields[key] || "N/A";

        }

    });

    if ($("emailStatus")) {

        $("emailStatus").textContent =
            data.emailVerified ? "Verified" : "Not Verified";

    }

    if ($("mobileStatus")) {

        $("mobileStatus").textContent =
            data.mobileVerified ? "Verified" : "Not Verified";

    }

}

/* ==========================================================
   LOGOUT
========================================================== */

function logoutStudent() {

    if (!confirm("Do you want to logout?")) {

        return;

    }

    localStorage.removeItem("currentUser");

    localStorage.removeItem("isLoggedIn");

    window.location.href = "login.html";

}

/* ==========================================================
   PAGE EVENTS
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* Application Page */

    if (page("application.html")) {

        const form = $("applicationForm");

        if (form) {

            form.addEventListener(
                "submit",
                submitApplication
            );

        }

        if ($("saveDraftBtn")) {

            $("saveDraftBtn").addEventListener(
                "click",
                saveDraft
            );

        }

        if ($("resetBtn")) {

            $("resetBtn").addEventListener(
                "click",
                function (e) {

                    e.preventDefault();

                    resetApplicationForm();

                }
            );

        }

    }

    /* Success Page */

    if (page("success.html")) {

        loadSuccessPage();

        if ($("logoutBtn")) {

            $("logoutBtn").addEventListener(
                "click",
                logoutStudent
            );

        }

        if ($("downloadBtn")) {

            $("downloadBtn").addEventListener(
                "click",
                function () {

                    window.print();

                }
            );

        }

    }

});

/* ==========================================================
   END OF SCRIPT
========================================================== */
