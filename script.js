const form = document.getElementById("signupForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const statusMsg = document.getElementById("status");

function setError(input, message) {
    document.getElementById(input.id + "Error").textContent = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
}

function setSuccess(input) {
    document.getElementById(input.id + "Error").textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
}

function validateUsername() {
    const value = username.value.trim();

    if (value === "") {
        setError(username, "Username is required.");
        return false;
    }

    if (value.length < 3) {
        setError(username, "Username must be at least 3 characters.");
        return false;
    }

    setSuccess(username);
    return true;
}

function validateEmail() {
    const value = email.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        setError(email, "Email is required.");
        return false;
    }

    if (!pattern.test(value)) {
        setError(email, "Enter a valid email address.");
        return false;
    }

    setSuccess(email);
    return true;
}

function validatePassword() {
    const value = password.value;

    if (value.length < 8) {
        setError(password, "Password must be at least 8 characters.");
        return false;
    }

    if (!/\d/.test(value)) {
        setError(password, "Password must contain one number.");
        return false;
    }

    setSuccess(password);
    return true;
}

function validateConfirmPassword() {
    if (confirmPassword.value === "") {
        setError(confirmPassword, "Please confirm your password.");
        return false;
    }

    if (confirmPassword.value !== password.value) {
        setError(confirmPassword, "Passwords do not match.");
        return false;
    }

    setSuccess(confirmPassword);
    return true;
}

// Real-time validation

username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);

password.addEventListener("input", () => {
    validatePassword();

    if (confirmPassword.value !== "") {
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener("input", validateConfirmPassword);

// Form submission

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const isValid =
        validateUsername() &&
        validateEmail() &&
        validatePassword() &&
        validateConfirmPassword();

    if (isValid) {
        statusMsg.textContent = "Form submitted successfully!";

        form.reset();

        document.querySelectorAll("input").forEach(input => {
            input.classList.remove("valid");
        });
    } else {
        statusMsg.textContent = "";
    }
});