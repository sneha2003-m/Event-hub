// This array stores all event details.
var events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        description: "Learn the basics of HTML, CSS and JavaScript.",
        fee: 100,
        image: "images/web.jpg"
    },
    {
        id: 2,
        name: "AI Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Main Auditorium",
        description: "Learn about Artificial Intelligence and its uses.",
        fee: 50,
        image: "images/ai.jpg"
    },
    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Computer Lab 2",
        description: "Show your programming and problem-solving skills.",
        fee: 150,
        image: "images/coding.jpg"
    },
    {
        id: 4,
        name: "Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        description: "Enjoy music, dance and other cultural programmes.",
        fee: 0,
        image: "images/cultural.jpg"
    },
    {
        id: 5,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Seminar Hall",
        description: "Get guidance about careers, interviews and jobs.",
        fee: 0,
        image: "images/guid.jpg"
    }
];

// Display events on events.html.
function displayEvents() {
    var eventList = document.getElementById("eventList");

    // This check allows the same file to be connected to other pages.
    if (eventList == null) {
        return;
    }

    var searchText = document.getElementById("search").value.toLowerCase();
    var selectedCategory = document.getElementById("category").value;
    var count = 0;

    eventList.innerHTML = "";

    for (var i = 0; i < events.length; i++) {
        var nameMatches = events[i].name.toLowerCase().includes(searchText);
        var categoryMatches = selectedCategory == "All" ||
                              events[i].category == selectedCategory;

        if (nameMatches && categoryMatches) {
            eventList.innerHTML +=
                "<div class='event-card'>" +
                "<img src='" + events[i].image + "' alt='" + events[i].name + "'>" +
                "<h3>" + events[i].name + "</h3>" +
                "<p><b>Category:</b> " + events[i].category + "</p>" +
                "<p><b>Date:</b> " + events[i].date + "</p>" +
                "<p><b>Venue:</b> " + events[i].venue + "</p>" +
                "<p>" + events[i].description + "</p>" +
                "<p><b>Fee:</b> Rs. " + events[i].fee + "</p>" +
                "<button onclick='viewEvent(" + events[i].id + ")'>View Details</button>" +
                "<button onclick='chooseEvent(" + events[i].id + ")'>Register Now</button>" +
                "</div>";

            count++;
        }
    }

    if (count == 0) {
        document.getElementById("noEvents").textContent = "No matching events found.";
    } else {
        document.getElementById("noEvents").textContent = "";
    }
}

// Show complete details in a simple message.
function viewEvent(id) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id == id) {
            alert("Event: " + events[i].name +
                  "\nCategory: " + events[i].category +
                  "\nDate: " + events[i].date +
                  "\nVenue: " + events[i].venue +
                  "\nDescription: " + events[i].description +
                  "\nFee: Rs. " + events[i].fee);
        }
    }
}

// Save the selected event and open the registration page.
function chooseEvent(id) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id == id) {
            localStorage.setItem("chosenEvent", events[i].name);
            window.location.href = "registrations.html";
            break;
        }
    }
}

// Fill the event dropdown on the registration page.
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

    // Select the event if the user clicked Register Now on an event card.
    var chosenEvent = localStorage.getItem("chosenEvent");
    if (chosenEvent != null) {
        dropdown.value = chosenEvent;
        localStorage.removeItem("chosenEvent");
    }
}

// Run the required functions when the page opens.
displayEvents();
loadEventOptions();
