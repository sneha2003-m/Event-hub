// Read saved registrations from the browser.
var registrations = JSON.parse(localStorage.getItem("registrations")) || [];

// Show an error message beside a form field.
function showError(id, message) {
    document.getElementById(id).textContent = message;
}

// Clear all form error messages.
function clearErrors() {
    var errorIds = ["nameError", "emailError", "mobileError", "genderError",
                    "departmentError", "yearError", "eventError", "interestError"];

    for (var i = 0; i < errorIds.length; i++) {
        showError(errorIds[i], "");
    }
}

// Check the form and save a registration.
function registerUser(event) {
    event.preventDefault();
    clearErrors();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var department = document.getElementById("department").value;
    var year = document.getElementById("year").value;
    var selectedEvent = document.getElementById("selectedEvent").value;
    var genderChoice = document.querySelector('input[name="gender"]:checked');
    var interestChoices = document.querySelectorAll('input[name="interest"]:checked');

    var valid = true;

    if (name.length < 3) {
        showError("nameError", "Name must contain at least 3 characters.");
        valid = false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError("emailError", "Enter a valid email address.");
        valid = false;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        showError("mobileError", "Mobile number must contain exactly 10 digits.");
        valid = false;
    }

    if (genderChoice == null) {
        showError("genderError", "Please select your gender.");
        valid = false;
    }

    if (department == "") {
        showError("departmentError", "Please select your department.");
        valid = false;
    }

    if (year == "") {
        showError("yearError", "Please select your year of study.");
        valid = false;
    }

    if (selectedEvent == "") {
        showError("eventError", "Please select an event.");
        valid = false;
    }

    if (interestChoices.length == 0) {
        showError("interestError", "Select at least one area of interest.");
        valid = false;
    }

    if (valid == false) {
        return;
    }

    // Put selected interests into an array.
    var interests = [];
    for (var i = 0; i < interestChoices.length; i++) {
        interests.push(interestChoices[i].value);
    }

    // Create a unique registration ID using the current time.
    var registrationId = "REG" + Date.now();

    // Create an object for this participant.
    var newRegistration = {
        id: registrationId,
        name: name,
        email: email,
        mobile: mobile,
        gender: genderChoice.value,
        department: department,
        year: year,
        selectedEvent: selectedEvent,
        interests: interests,
        comments: document.getElementById("comments").value,
        date: new Date().toLocaleDateString(),
        status: "Active"
    };

    registrations.push(newRegistration);
    localStorage.setItem("registrations", JSON.stringify(registrations));

    document.getElementById("successMessage").textContent =
        "Registration successful! Your ID is " + registrationId;

    document.getElementById("registrationForm").reset();

    displayRegistrations();
}

// Display all registrations in a table.
function displayRegistrations() {
    var area = document.getElementById("registrationDetails");

    if (area == null) {
        return;
    }

    if (registrations.length == 0) {
        area.innerHTML = "<p>No registrations found.</p>";
        return;
    }

    var table = "<table>";
    table += "<tr><th>Registration ID</th><th>Name</th><th>Email</th>" +
             "<th>Event</th><th>Date</th><th>Status</th><th>Action</th></tr>";

    for (var i = 0; i < registrations.length; i++) {
        table += "<tr>";
        table += "<td>" + registrations[i].id + "</td>";
        table += "<td>" + registrations[i].name + "</td>";
        table += "<td>" + registrations[i].email + "</td>";
        table += "<td>" + registrations[i].selectedEvent + "</td>";
        table += "<td>" + registrations[i].date + "</td>";
        table += "<td>" + registrations[i].status + "</td>";
        table += "<td>";
        table += "<button class='table-button' onclick='viewRegistration(" + i + ")'>View</button>";

        if (registrations[i].status == "Active") {
            table += "<button class='table-button cancel-button' onclick='cancelRegistration(" + i + ")'>Cancel</button>";
        }

        table += "</td></tr>";
    }

    table += "</table>";
    area.innerHTML = table;
}

// Show the full details of one registration.
function viewRegistration(index) {
    var r = registrations[index];

    alert("Registration ID: " + r.id +
          "\nName: " + r.name +
          "\nEmail: " + r.email +
          "\nMobile: " + r.mobile +
          "\nGender: " + r.gender +
          "\nDepartment: " + r.department +
          "\nYear: " + r.year +
          "\nEvent: " + r.selectedEvent +
          "\nInterests: " + r.interests.join(", ") +
          "\nComments: " + r.comments +
          "\nStatus: " + r.status);
}

// Change the status when a user cancels.
function cancelRegistration(index) {
    var answer = confirm("Are you sure you want to cancel this registration?");

    if (answer == true) {
        registrations[index].status = "Cancelled";
        localStorage.setItem("registrations", JSON.stringify(registrations));
        displayRegistrations();
    }
}

// Show the table when registrations.html opens.
displayRegistrations();
