const form = document.querySelector("#loginForm");
const message = document.querySelector("#message");
const deleteButton = document.querySelector("#deleteAccount");


// Display messages

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}


// Login form event

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let username = document.querySelector("#username").value.trim();
    let password = document.querySelector("#password").value;


    if (username === "" || password === "") {
        showMessage("Please enter all fields!", "red");
        return;
    }


    try {

        // Retrieve registered user

        let storedData = localStorage.getItem("registeredUser");

        if (storedData === null) {
            showMessage("No account found. Please register!", "red");
            return;
        }


        // Convert JSON string into object

        let user = JSON.parse(storedData);


        // Validate credentials

        if (username === user.username &&
            password === user.password) {

            // Store only required session details

            let loggedInUser = {
                fullname: user.fullname,
                username: user.username,
                email: user.email
            };


            // Create login session

            sessionStorage.setItem(
                "loggedInUser",
                JSON.stringify(loggedInUser)
            );

            showMessage("Login successful!", "green");

            setTimeout(function () {
                window.location.href = "home.html";
            }, 1000);

        } else {

            showMessage("Invalid username or password!", "red");

        }

    } catch (error) {

        showMessage("Unable to login!", "red");
        console.log(error);

    }

});


// Property way of event handling

deleteButton.onclick = function () {

    let confirmation = confirm(
        "Do you want to remove the registered account?"
    );

    if (confirmation) {

        localStorage.removeItem("registeredUser");

        sessionStorage.removeItem("loggedInUser");

        showMessage("Registered account removed!", "green");

    }

};


// Mouse Events

deleteButton.addEventListener("mouseover", function () {

    deleteButton.style.backgroundColor = "#991b1b";

});

deleteButton.addEventListener("mouseout", function () {

    deleteButton.style.backgroundColor = "#dc2626";

});