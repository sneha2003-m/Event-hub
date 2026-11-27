// Read the registration data saved by registration.js.
var savedRegistrations = JSON.parse(localStorage.getItem("registrations")) || [];

// Count the events and registrations for the home page.
function updateDashboard() {
    var totalEventsElement = document.getElementById("totalEvents");

    // Do nothing if this page does not have the dashboard.
    if (totalEventsElement == null) {
        return;
    }

    var totalEvents = events.length;
    var technicalCount = 0;
    var culturalCount = 0;
    var activeCount = 0;
    var cancelledCount = 0;

    for (var i = 0; i < events.length; i++) {
        if (events[i].category == "Technical Workshop" ||
            events[i].category == "Coding Competition") {
            technicalCount++;
        }

        if (events[i].category == "Cultural Event") {
            culturalCount++;
        }
    }

    for (var i = 0; i < savedRegistrations.length; i++) {
        if (savedRegistrations[i].status == "Active") {
            activeCount++;
        }

        if (savedRegistrations[i].status == "Cancelled") {
            cancelledCount++;
        }
    }

    document.getElementById("totalEvents").textContent = totalEvents;
    document.getElementById("totalRegistrations").textContent = activeCount;
    document.getElementById("technicalEvents").textContent = technicalCount;
    document.getElementById("culturalEvents").textContent = culturalCount;
    document.getElementById("cancelledEvents").textContent = cancelledCount;
}

updateDashboard();
