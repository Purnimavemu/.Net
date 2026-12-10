
// ========================================
// 1. VARIABLES AND DOM SELECTORS
// ========================================

const API_URL = "https://dummyjson.com/users";

let users = [];
let filteredUsers = [];

let currentPage = 1;
const usersPerPage = 10;

const userContainer = document.querySelector("#userContainer");
const search = document.querySelector("#search");
const genderFilter = document.querySelector("#genderFilter");
const ageFilter = document.querySelector("#ageFilter");
const departmentFilter = document.querySelector("#departmentFilter");
const sort = document.querySelector("#sort");

const message = document.querySelector("#message");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const refreshBtn = document.querySelector("#refreshBtn");


// ========================================
// 2. FETCH API DATA
// ========================================

async function fetchUsers() {

    message.textContent = "Loading users...";
    message.style.color = "blue";

    userContainer.innerHTML = "";

    refreshBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;

    try {

        let allUsers = [];
        let skip = 0;
        let total;

        // Fetch users in batches of 10

        do {

            let response = await fetch(
                API_URL + "?limit=10&skip=" + skip
            );

            // Check HTTP response

            if (!response.ok) {
                throw new Error("Unable to fetch user data");
            }

            // Convert response into JSON

            let data = await response.json();

            total = data.total;

            allUsers = allUsers.concat(data.users);

            skip += data.users.length;

            if (data.users.length === 0) {
                break;
            }

        } while (skip < total);


        users = allUsers;

        console.log("Fetched Users:", users);

        populateDepartments();

        displayStatistics();

        applyFilters();

        message.textContent = "";

    } catch (error) {

        users = [];
        filteredUsers = [];

        displayStatistics();
        displayUsers();

        message.textContent =
            "Error loading users. Please try again.";

        message.style.color = "red";

        console.error(error);

    } finally {

        refreshBtn.disabled = false;

    }

}


// ========================================
// 3. DISPLAY STATISTICS
// ========================================

function displayStatistics() {

    let maleCount = 0;
    let femaleCount = 0;

    let departments = {};

    for (let user of users) {

        if (user.gender === "male") {
            maleCount++;
        }

        if (user.gender === "female") {
            femaleCount++;
        }

        let department = user.company.department;

        if (departments[department]) {

            departments[department]++;

        } else {

            departments[department] = 1;

        }

    }

    document.querySelector("#totalUsers").textContent =
        users.length;

    document.querySelector("#maleUsers").textContent =
        maleCount;

    document.querySelector("#femaleUsers").textContent =
        femaleCount;

    document.querySelector("#totalDepartments").textContent =
        Object.keys(departments).length;


    // Department-wise count

    const departmentStats =
        document.querySelector("#departmentStats");

    departmentStats.innerHTML = "";

    for (let department in departments) {

        let div = document.createElement("div");

        div.className = "department-item";

        div.textContent =
            department + ": " + departments[department];

        departmentStats.appendChild(div);

    }

}


// ========================================
// 4. POPULATE DEPARTMENT FILTER
// ========================================

function populateDepartments() {

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    let departments = [];

    for (let user of users) {

        let department = user.company.department;

        if (!departments.includes(department)) {

            departments.push(department);

        }

    }

    departments.sort();

    for (let department of departments) {

        let option = document.createElement("option");

        option.value = department;

        option.textContent = department;

        departmentFilter.appendChild(option);

    }

}


// ========================================
// 5. SEARCH, FILTER AND SORT
// ========================================

function applyFilters() {

    let searchValue = search.value.toLowerCase().trim();

    let genderValue = genderFilter.value;

    let ageValue = ageFilter.value;

    let departmentValue = departmentFilter.value;

    let sortValue = sort.value;


    // Search by first name or last name

    filteredUsers = users.filter(function (user) {

        let fullName =
            user.firstName + " " + user.lastName;

        return fullName.toLowerCase().includes(searchValue);

    });


    // Gender filter

    if (genderValue !== "") {

        filteredUsers = filteredUsers.filter(function (user) {

            return user.gender === genderValue;

        });

    }


    // Age filter

    if (ageValue === "above") {

        filteredUsers = filteredUsers.filter(function (user) {

            return user.age > 30;

        });

    }

    if (ageValue === "below") {

        filteredUsers = filteredUsers.filter(function (user) {

            return user.age < 30;

        });

    }


    // Department filter

    if (departmentValue !== "") {

        filteredUsers = filteredUsers.filter(function (user) {

            return user.company.department === departmentValue;

        });

    }


    // Sorting by name A-Z

    if (sortValue === "nameAsc") {

        filteredUsers.sort(function (a, b) {

            return a.firstName.localeCompare(b.firstName);

        });

    }


    // Sorting by name Z-A

    if (sortValue === "nameDesc") {

        filteredUsers.sort(function (a, b) {

            return b.firstName.localeCompare(a.firstName);

        });

    }


    // Sorting by age ascending

    if (sortValue === "ageAsc") {

        filteredUsers.sort(function (a, b) {

            return a.age - b.age;

        });

    }


    // Sorting by age descending

    if (sortValue === "ageDesc") {

        filteredUsers.sort(function (a, b) {

            return b.age - a.age;

        });

    }

    currentPage = 1;

    displayUsers();

}


// ========================================
// 6. CREATE TEXT ELEMENTS
// ========================================

function addDetail(container, label, value) {

    let paragraph = document.createElement("p");

    let heading = document.createElement("strong");

    heading.textContent = label + ": ";

    paragraph.appendChild(heading);

    paragraph.appendChild(
        document.createTextNode(value)
    );

    container.appendChild(paragraph);

}


// ========================================
// 7. DISPLAY USER CARDS AND PAGINATION
// ========================================

function displayUsers() {

    userContainer.innerHTML = "";

    let totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    let start = (currentPage - 1) * usersPerPage;

    let end = start + usersPerPage;

    let pageUsers = filteredUsers.slice(start, end);


    document.querySelector("#resultCount").textContent =
        "Matching users: " + filteredUsers.length;


    // Check whether users exist

    if (pageUsers.length === 0) {

        let noUsers = document.createElement("p");

        noUsers.textContent = "No users found.";

        userContainer.appendChild(noUsers);

    }


    // Create a card for each user

    for (let user of pageUsers) {

        let card = document.createElement("div");

        card.className = "user-card";


        let profile = document.createElement("div");

        profile.className = "profile";


        // Profile Image

        let image = document.createElement("img");

        image.src = user.image;

        image.alt = user.firstName + " profile";

        profile.appendChild(image);


        // Full Name

        let name = document.createElement("h2");

        name.textContent =
            user.firstName + " " + user.lastName;

        profile.appendChild(name);


        // Department

        let department = document.createElement("p");

        department.textContent = user.company.department;

        profile.appendChild(department);

        card.appendChild(profile);


        // User Details

        addDetail(card, "User ID", user.id);

        addDetail(card, "Age", user.age);

        addDetail(card, "Gender", user.gender);

        addDetail(card, "Email", user.email);

        addDetail(card, "Phone", user.phone);

        addDetail(
            card,
            "Address",
            user.address.address + ", " +
            user.address.city + ", " +
            user.address.state
        );

        addDetail(card, "Company", user.company.name);


        // View Details Button

        let button = document.createElement("button");

        button.textContent = "View Details";

        button.addEventListener("click", function () {

            showDetails(user);

        });

        card.appendChild(button);


        // Append card to main container

        userContainer.appendChild(card);

    }


    // Display current page number

    document.querySelector("#pageNumber").textContent =
        totalPages === 0
        ? "Page 0 of 0"
        : "Page " + currentPage + " of " + totalPages;


    // Enable and disable pagination buttons

    prevBtn.disabled = currentPage <= 1;

    nextBtn.disabled = currentPage >= totalPages;

}


// ========================================
// 8. PREVIOUS AND NEXT PAGE
// ========================================

prevBtn.addEventListener("click", function () {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();

    }

});


nextBtn.addEventListener("click", function () {

    let totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();

    }

});


// ========================================
// 9. USER DETAILS MODAL
// ========================================

function showDetails(user) {

    const modal = document.querySelector("#modal");

    const details = document.querySelector("#modalDetails");

    details.innerHTML = "";


    let image = document.createElement("img");

    image.src = user.image;

    image.alt = user.firstName + " profile";

    details.appendChild(image);


    addDetail(details, "User ID", user.id);

    addDetail(
        details,
        "Name",
        user.firstName + " " + user.lastName
    );

    addDetail(details, "Username", user.username);

    addDetail(details, "Age", user.age);

    addDetail(details, "Gender", user.gender);

    addDetail(details, "Email", user.email);

    addDetail(details, "Phone", user.phone);

    addDetail(details, "Date of Birth", user.birthDate);

    addDetail(details, "Blood Group", user.bloodGroup);

    addDetail(details, "University", user.university);

    addDetail(details, "Company", user.company.name);

    addDetail(details, "Department", user.company.department);

    addDetail(details, "Job Title", user.company.title);

    addDetail(
        details,
        "Address",
        user.address.address + ", " +
        user.address.city + ", " +
        user.address.state + ", " +
        user.address.country
    );

    modal.hidden = false;

}


document.querySelector("#closeModal")
    .addEventListener("click", function () {

        document.querySelector("#modal").hidden = true;

    });


// Close modal when clicking outside

document.querySelector("#modal")
    .addEventListener("click", function (event) {

        if (event.target.id === "modal") {

            document.querySelector("#modal").hidden = true;

        }

    });


// Close modal using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        document.querySelector("#modal").hidden = true;

    }

});


// ========================================
// 10. EVENT LISTENERS
// ========================================

search.addEventListener("input", applyFilters);

genderFilter.addEventListener("change", applyFilters);

ageFilter.addEventListener("change", applyFilters);

departmentFilter.addEventListener("change", applyFilters);

sort.addEventListener("change", applyFilters);


// Refresh API Data

refreshBtn.addEventListener("click", fetchUsers);


// Reset Filters

document.querySelector("#resetBtn")
    .addEventListener("click", function () {

        search.value = "";

        genderFilter.value = "";

        ageFilter.value = "";

        departmentFilter.value = "";

        sort.value = "";

        applyFilters();

    });


// ========================================
// 11. INITIAL FUNCTION CALL
// ========================================

fetchUsers();
