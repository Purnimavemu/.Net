// Retrieve active login session

let storedSession = sessionStorage.getItem("loggedInUser");


// Prevent unauthorized access

if (storedSession === null) {

    window.location.replace("login.html");

} else {

    try {

        let user = JSON.parse(storedSession);

        let registeredUser = JSON.parse(
            localStorage.getItem("registeredUser")
        );

        // Check whether registered account still exists

        if (registeredUser === null ||
            registeredUser.username !== user.username) {

            sessionStorage.removeItem("loggedInUser");
            window.location.replace("login.html");

        } else {

            // Display user information

            document.querySelector("#welcome").textContent =
                "Welcome, " + user.fullname + "!";

            document.querySelector("#displayUsername").textContent =
                user.username;

            document.querySelector("#displayEmail").textContent =
                user.email;

            document.querySelector("#avatar").textContent =
                user.fullname.charAt(0).toUpperCase();


            // Display static HTML using innerHTML

            document.querySelector("#notification").innerHTML =
                "<p>Account status: <strong>Active</strong></p>";


            // Creating HTML element dynamically

            let notification = document.createElement("p");

            notification.textContent = "Login session is active.";

            notification.className = "notification";

            document.querySelector("#notification")
                .appendChild(notification);


            // Removing HTML element dynamically

            setTimeout(function () {
                notification.remove();
            }, 4000);


            // Display dashboard

            document.querySelector("#dashboard").hidden = false;

        }

    } catch (error) {

        sessionStorage.removeItem("loggedInUser");

        window.location.replace("login.html");

    }

}


// Logout - Property way

document.querySelector("#logout").onclick = function () {

    sessionStorage.removeItem("loggedInUser");

    window.location.replace("login.html");

};


// Clear complete session storage

document.querySelector("#clearSession")
    .addEventListener("click", function () {

        if (confirm("Clear all session storage for this website?")) {

            sessionStorage.clear();

            window.location.replace("login.html");

        }

    });


// Clear complete local and session storage

document.querySelector("#clearData")
    .addEventListener("click", function () {

        if (confirm("Delete all stored data for this website?")) {

            localStorage.clear();

            sessionStorage.clear();

            window.location.replace("register.html");

        }

    });


// Recheck session when returning through browser history

window.addEventListener("pageshow", function () {

    if (sessionStorage.getItem("loggedInUser") === null) {

        window.location.replace("login.html");

    }

});