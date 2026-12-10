// DOM Selectors

const form = document.querySelector("#registerForm");
const message = document.getElementById("message");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirmPassword");


// Function to display messages

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}


// Attribute way of event handling

function togglePassword() {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        confirmInput.type = "text";
    } else {
        passwordInput.type = "password";
        confirmInput.type = "password";
    }
}


// Keyboard Event

passwordInput.addEventListener("keyup", function () {

    if (passwordInput.value.length < 6) {
        showMessage("Password must contain at least 6 characters", "red");
    } else {
        showMessage("Password length is valid", "green");
    }

});


// Form Event - Event Listener Way

form.addEventListener("submit", function (event) {

    // Prevent automatic page refresh
    event.preventDefault();

    // Reading input values

    let fullname = document.querySelector("#fullname").value.trim();
    let username = document.querySelector("#username").value.trim();
    let email = document.querySelector("#email").value.trim();
    let password = passwordInput.value;
    let confirmPassword = confirmInput.value;


    // Validate empty fields

    if (fullname === "" || username === "" ||
        email === "" || password === "" ||
        confirmPassword === "") {

        showMessage("All fields are required!", "red");
        return;
    }


    // Email validation

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Enter a valid email address!", "red");
        return;
    }


    // Password length validation

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters!", "red");
        return;
    }


    // Confirm password validation

    if (password !== confirmPassword) {
        showMessage("Passwords do not match!", "red");
        return;
    }


    // Prevent replacing an existing registered account

    if (localStorage.getItem("registeredUser") !== null) {
        showMessage("An account already exists. Please login.", "red");
        return;
    }


    // Create user object

    let user = {
        fullname: fullname,
        username: username,
        email: email,
        password: password
    };


    try {

        // Store object in Local Storage

        localStorage.setItem(
            "registeredUser",
            JSON.stringify(user)
        );

        showMessage("Registration successful!", "green");

        form.reset();

        // Redirect after 1 second

        setTimeout(function () {
            window.location.href = "login.html";
        }, 1000);

    } catch (error) {

        showMessage("Unable to save user details!", "red");
        console.log(error);

    }

});