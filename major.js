
// STEP 1: OTP VERIFICATION

let generatedOTP;
let timeLeft = 60;
let timer;

function generateOTP() {
    let phone = document.getElementById("phone").value;

    if (!/^[6-9]\d{9}$/.test(phone)) {
        document.getElementById("otpMessage").textContent =
            "Enter a valid 10 digit mobile number.";
        return;
    }

    generatedOTP = Math.floor(100000 + Math.random() * 900000);
    timeLeft = 60;

    document.getElementById("otpArea").classList.remove("hidden");
    document.getElementById("otpHint").textContent =
        "Demo OTP: " + generatedOTP;
    document.getElementById("otpMessage").textContent =
        "OTP generated successfully.";

    clearInterval(timer);
    updateTimer();

    timer = setInterval(function () {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timer);
        }
    }, 1000);
}

function updateTimer() {
    document.getElementById("timer").textContent =
        "OTP expires in: " + timeLeft + " seconds";
}

function verifyOTP() {
    let enteredOTP = document.getElementById("otp").value;
    let message = document.getElementById("otpMessage");

    if (enteredOTP.length !== 6 || timeLeft <= 0 ||
        Number(enteredOTP) !== generatedOTP) {
        message.textContent = "Invalid or expired OTP!";
        return;
    }

    clearInterval(timer);

    document.getElementById("otpPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");

    document.getElementById("mobile").value =
        document.getElementById("phone").value;

    message.textContent = "";
}


// STEP 2: PASSWORD STRENGTH

let password = document.getElementById("password");

function checkPassword() {
    let value = password.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[!@#$%^&*(),.?":{}|<>_\-+=]/.test(value)) score++;

    let bar = document.getElementById("bar");
    let text = document.getElementById("strengthText");

    bar.style.width = (score * 25) + "%";

    if (score <= 2) {
        text.textContent = "Password Strength: Weak";
        bar.style.background = "#d9534f";
    } else if (score === 3) {
        text.textContent = "Password Strength: Medium";
        bar.style.background = "#e5a13b";
    } else {
        text.textContent = "Password Strength: Strong";
        bar.style.background = "#269d65";
    }
}

password.addEventListener("input", checkPassword);


// STEP 3: SHOW / HIDE PASSWORD

// document.getElementById("togglePassword").addEventListener("click",
//     function () {
//         let confirm = document.getElementById("confirm");
//         let fields = [password, confirm];
//         let show = password.type === "password";

//         fields.forEach(function (field) {
//             let start = field.selectionStart;
//             let end = field.selectionEnd;

//             field.type = show ? "text" : "password";

//             field.setSelectionRange(start, end);
//         });

//         this.textContent = show ? "Hide" : "Show";
//     }
// );


// STEP 4: AGE VALIDATION

function calculateAge(dob) {
    let birth = new Date(dob + "T00:00:00");
    let today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    let month = today.getMonth() - birth.getMonth();

    if (month < 0 ||
        (month === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    return age;
}


// STEP 5: FORM VALIDATION

let form = document.getElementById("registerForm");

let nameField = document.getElementById("name");
let emailField = document.getElementById("email");
let dobField = document.getElementById("dob");
let confirmField = document.getElementById("confirm");
let termsField = document.getElementById("terms");

// Prevent selecting a future date
dobField.max = new Date().toLocaleDateString("en-CA");

function validateForm() {
    nameField.setCustomValidity(
        nameField.value.trim().length < 3 ?
        "Please enter your full name." : ""
    );

    dobField.setCustomValidity(
        !dobField.value || calculateAge(dobField.value) < 18 ?
        "You must be at least 18 years old." : ""
    );

    let rules =
        password.value.length >= 8 &&
        /[A-Z]/.test(password.value) &&
        /[a-z]/.test(password.value) &&
        /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password.value);

    password.setCustomValidity(
        rules ? "" : "Password must have 8 characters, uppercase, lowercase and special character."
    );

    confirmField.setCustomValidity(
        confirmField.value === password.value &&
        confirmField.value !== "" ?
        "" : "Passwords do not match."
    );

    termsField.setCustomValidity(
        termsField.checked ? "" : "Please accept the terms and conditions."
    );

    return form.checkValidity();
}

// Validate again when leaving a field
[nameField, emailField, dobField, password, confirmField]
    .forEach(function (field) {
        field.addEventListener("blur", validateForm);
    });

// Update password errors while typing
password.addEventListener("input", validateForm);
confirmField.addEventListener("input", validateForm);
dobField.addEventListener("change", validateForm);
termsField.addEventListener("change", validateForm);


// STEP 6: SUBMIT REGISTRATION

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
        form.reportValidity();
        form.querySelector(":invalid").focus();
        return;
    }

    let name = nameField.value.trim();
    let email = emailField.value.trim();
    let mobile = document.getElementById("mobile").value;
    let dob = dobField.value;

    document.getElementById("userDetails").textContent =
        "Name: " + name +
        "\nEmail: " + email +
        "\nMobile: +91 " + mobile +
        "\nDate of Birth: " + dob;

    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("successPage").classList.remove("hidden");
});
