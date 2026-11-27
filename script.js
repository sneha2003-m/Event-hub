
// ===================================
// MODULE 1: EVENT DETAILS
// ===================================

var events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript.",
        fee: 100
    },

    {
        id: 2,
        name: "AI Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Main Auditorium",
        description: "Introduction to Artificial Intelligence.",
        fee: 50
    },

    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Lab 2",
        description: "Test your programming skills.",
        fee: 150
    },

    {
        id: 4,
        name: "Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        description: "Music, dance and cultural activities.",
        fee: 0
    },

    {
        id: 5,
        name: "Career Guidance",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Seminar Hall",
        description: "Learn about career opportunities.",
        fee: 0
    }
];


// ===================================
// MODULE 2: DISPLAY EVENTS
// ===================================

function displayEvents() {

    var eventList = document.getElementById("eventList");

    if (eventList == null) {
        return;
    }

    var search = document.getElementById("search").value.toLowerCase();

    var category = document.getElementById("category").value;

    eventList.innerHTML = "";

    var count = 0;

    for (var i = 0; i < events.length; i++) {

        if (
            events[i].name.toLowerCase().includes(search) &&
            (category == "All" || events[i].category == category)
        ) {

            eventList.innerHTML +=
                "<div class='event-card'>" +
                "<h3>" + events[i].name + "</h3>" +
                "<p>Category: " + events[i].category + "</p>" +
                "<p>Date: " + events[i].date + "</p>" +
                "<p>Venue: " + events[i].venue + "</p>" +
                "<p>" + events[i].description + "</p>" +
                "<p>Fee: Rs. " + events[i].fee + "</p>" +
                "<button onclick='viewDetails(" + events[i].id + ")'>View Details</button>" +
                "<button onclick='selectEvent(" + events[i].id + ")'>Register Now</button>" +
                "</div>";

            count++;
        }
    }

    if (count == 0) {
        document.getElementById("noEvents").textContent =
            "No matching events found.";
    } else {
        document.getElementById("noEvents").textContent = "";
    }
}


// ===================================
// VIEW EVENT DETAILS
// ===================================

function viewDetails(id) {

    for (var i = 0; i < events.length; i++) {

        if (events[i].id == id) {

            alert(
                "Event Name: " + events[i].name +
                "\nCategory: " + events[i].category +
                "\nDate: " + events[i].date +
                "\nVenue: " + events[i].venue +
                "\nDescription: " + events[i].description +
                "\nFee: Rs. " + events[i].fee
            );

        }
    }
}


// ===================================
// SELECT EVENT FOR REGISTRATION
// ===================================

function loadEventOptions() {

    var dropdown = document.getElementById("selectedEvent");

    if (dropdown == null) {
        return;
    }

    for (var i = 0; i < events.length; i++) {

        var option = document.createElement("option");

        option.value = events[i].name;

        option.textContent = events[i].name;

        dropdown.appendChild(option);
    }
}


function selectEvent(id) {

    for (var i = 0; i < events.length; i++) {

        if (events[i].id == id) {

            window.location.href = "registrations.html";

        }
    }
}


// ===================================
// MODULE 3: REGISTRATION
// ===================================

// Get previous registrations from localStorage

var registrations = JSON.parse(localStorage.getItem("registrations")) || [];

function registerUser(event) {

    event.preventDefault();

    var name = document.getElementById("name").value.trim();

    var email = document.getElementById("email").value.trim();

    var mobile = document.getElementById("mobile").value.trim();

    var department = document.getElementById("department").value;

    var year = document.getElementById("year").value;

    var selectedEvent = document.getElementById("selectedEvent").value;

    // Name Validation

    if (name.length < 3) {

        alert("Name must contain at least 3 characters.");

        return;
    }

    // Email Validation

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Enter a valid email address.");

        return;
    }

    // Mobile Validation

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Mobile number must contain exactly 10 digits.");

        return;
    }

    // Gender Validation

    var gender = document.querySelector('input[name="gender"]:checked');

    if (gender == null) {

        alert("Please select your gender.");

        return;
    }

    // Interest Validation

    var interests = document.querySelectorAll('input[name="interest"]:checked');

    if (interests.length == 0) {

        alert("Please select at least one area of interest.");

        return;
    }

    // Generate Registration ID

    var regID = "REG" + (1000 + registrations.length + 1);

    // Create Registration Object

    var newRegistration = {

        id: regID,

        name: name,

        email: email,

        mobile: mobile,

        gender: gender.value,

        department: department,

        year: year,

        selectedEvent: selectedEvent,

        date: new Date().toLocaleDateString(),

        status: "Active",

        comments: document.getElementById("comments").value

    };

    // Add registration to array

    registrations.push(newRegistration);

    // Save in localStorage

    localStorage.setItem("registrations", JSON.stringify(registrations));

    alert("Registration Successful!\nYour Registration ID is: " + regID);

    // Clear Form

    document.getElementById("registrationForm").reset();

    displayRegistrations();

    updateDashboard();
}


// ===================================
// MODULE 4: MY REGISTRATIONS
// ===================================

function displayRegistrations() {

    var area = document.getElementById("registrationDetails");

    if (area == null) {
        return;
    }

    var table = "<table>";

    table += "<tr>";
    table += "<th>ID</th>";
    table += "<th>Name</th>";
    table += "<th>Email</th>";
    table += "<th>Event</th>";
    table += "<th>Date</th>";
    table += "<th>Status</th>";
    table += "<th>Action</th>";
    table += "</tr>";

    for (var i = 0; i < registrations.length; i++) {

        table += "<tr>";

        table += "<td>" + registrations[i].id + "</td>";

        table += "<td>" + registrations[i].name + "</td>";

        table += "<td>" + registrations[i].email + "</td>";

        table += "<td>" + registrations[i].selectedEvent + "</td>";

        table += "<td>" + registrations[i].date + "</td>";

        table += "<td>" + registrations[i].status + "</td>";

        table += "<td>";

        table += "<button onclick='viewRegistration(" + i + ")'>View</button>";

        if (registrations[i].status == "Active") {

            table += "<button onclick='cancelRegistration(" + i + ")'>Cancel</button>";

        }

        table += "</td>";

        table += "</tr>";
    }

    table += "</table>";

    area.innerHTML = table;
}


// View Registration Details

function viewRegistration(index) {

    var r = registrations[index];

    alert(
        "Registration ID: " + r.id +
        "\nName: " + r.name +
        "\nEmail: " + r.email +
        "\nMobile: " + r.mobile +
        "\nGender: " + r.gender +
        "\nDepartment: " + r.department +
        "\nYear: " + r.year +
        "\nEvent: " + r.selectedEvent +
        "\nInterest: " + r.interests +
        "\nStatus: " + r.status
    );
}


// Cancel Registration

function cancelRegistration(index) {

    var answer = confirm("Are you sure you want to cancel this registration?");

    if (answer == true) {

        registrations[index].status = "Cancelled";

        localStorage.setItem("registrations", JSON.stringify(registrations));

        alert("Registration cancelled successfully.");

        displayRegistrations();

        updateDashboard();
    }
}


// ===================================
// MODULE 5: DASHBOARD
// ===================================

function updateDashboard() {

    var totalEvents = document.getElementById("totalEvents");

    if (totalEvents == null) {
        return;
    }

    var technical = 0;

    var cultural = 0;

    var totalRegistrations = 0;

    var cancelled = 0;

    // Count event categories

    for (var i = 0; i < events.length; i++) {

        if (events[i].category == "Technical Workshop") {

            technical++;
        }

        if (events[i].category == "Cultural Event") {

            cultural++;
        }
    }

    // Count registrations

    for (var i = 0; i < registrations.length; i++) {

        if (registrations[i].status == "Active") {

            totalRegistrations++;
        }

        if (registrations[i].status == "Cancelled") {

            cancelled++;
        }
    }

    document.getElementById("totalEvents").textContent = events.length;

    document.getElementById("totalRegistrations").textContent = totalRegistrations;

    document.getElementById("technicalEvents").textContent = technical;

    document.getElementById("culturalEvents").textContent = cultural;

    document.getElementById("cancelledEvents").textContent = cancelled;
}


// ===================================
// RUN FUNCTIONS WHEN PAGE LOADS
// ===================================

displayEvents();

loadEventOptions();

displayRegistrations();

updateDashboard();
