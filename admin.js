
/* =========================================================
   CUTS & CROWN - ADMIN DASHBOARD JAVASCRIPT

   This file controls the functionality of the dashboard.

   It handles:
   1. Admin login and logout demonstration
   2. Dashboard navigation
   3. Mobile sidebar
   4. Booking records
   5. Booking acceptance and rejection
   6. Customer records
   7. Search and filtering
   8. Dashboard statistics
   9. Business settings demonstration

   IMPORTANT:
   This is currently frontend-only demo functionality.
   The records are stored in JavaScript, not MySQL.
========================================================= */


/* =========================================================
   1. WAIT FOR THE HTML DOCUMENT TO LOAD

   DOMContentLoaded ensures that JavaScript only starts
   working after the browser has loaded the HTML structure.

   This prevents JavaScript from trying to select elements
   that do not exist on the page yet.
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       2. SELECT IMPORTANT HTML ELEMENTS

       getElementById() allows JavaScript to access HTML
       elements using their unique IDs.
    ===================================================== */

    const loginScreen = document.getElementById("login-screen");
    const appShell = document.getElementById("app-shell");

    const loginForm = document.getElementById("login-form");

    const sidebar = document.getElementById("sidebar");

    const mobileMenu = document.getElementById("mobile-menu");


    /* =====================================================
       3. SAMPLE BOOKING RECORDS

       These are demonstration bookings.

       Each booking contains:
       - id: Unique booking identification number
       - name: Customer's name
       - email: Customer's email address
       - phone: Customer's phone number
       - services: Services selected by the customer
       - barber: Selected barber
       - date: Appointment date
       - time: Appointment time
       - status: Current booking status

       These records will eventually be retrieved from
       your MySQL database through your Flask backend.

       For now, changes only exist while this page remains
       open. Refreshing the page resets them.
    ===================================================== */

    let bookings = [

        {
            id: 1,
            name: "Daniel Okafor",
            email: "daniel.okafor@email.com",
            phone: "+234 801 234 5678",
            services: "Classic Haircut",
            barber: "Classless Paulinus",
            date: "26 Nov 2026",
            time: "10:00 AM",
            status: "Pending"
        },

        {
            id: 2,
            name: "Samuel James",
            email: "samuel.james@email.com",
            phone: "+234 802 345 6789",
            services: "Haircut, Beard Grooming",
            barber: "Charismatic Faruq",
            date: "26 Nov 2026",
            time: "12:30 PM",
            status: "Pending"
        },

        {
            id: 3,
            name: "Michael Musa",
            email: "michael.musa@email.com",
            phone: "+234 803 456 7890",
            services: "Facials",
            barber: "Whimsical Tunde",
            date: "27 Nov 2026",
            time: "09:00 AM",
            status: "Accepted"
        },

        {
            id: 4,
            name: "David Eze",
            email: "david.eze@email.com",
            phone: "+234 804 567 8901",
            services: "Hair Washing",
            barber: "Nonchalant Gyang",
            date: "27 Nov 2026",
            time: "11:00 AM",
            status: "Pending"
        },

        {
            id: 5,
            name: "Joshua Bello",
            email: "joshua.bello@email.com",
            phone: "+234 805 678 9012",
            services: "Classic Haircut",
            barber: "Discombobulated Chukwuebuka",
            date: "28 Nov 2026",
            time: "01:00 PM",
            status: "Accepted"
        },

        {
            id: 6,
            name: "Emmanuel Obi",
            email: "emmanuel.obi@email.com",
            phone: "+234 806 789 0123",
            services: "Beard Grooming",
            barber: "Classless Paulinus",
            date: "28 Nov 2026",
            time: "03:00 PM",
            status: "Declined"
        },

        {
            id: 7,
            name: "Peter Danjuma",
            email: "peter.danjuma@email.com",
            phone: "+234 807 890 1234",
            services: "Hair Dyeing",
            barber: "Charismatic Faruq",
            date: "29 Nov 2026",
            time: "10:30 AM",
            status: "Accepted"
        },

        {
            id: 8,
            name: "Tobi Akin",
            email: "tobi.akin@email.com",
            phone: "+234 808 901 2345",
            services: "Classic Haircut, Facials",
            barber: "Whimsical Tunde",
            date: "29 Nov 2026",
            time: "02:00 PM",
            status: "Accepted"
        }

    ];


    /* =====================================================
       4. SAMPLE CUSTOMER RECORDS

       These records populate the Customers section.

       The booking counts and last appointment dates are
       manually entered sample information.

       In the future, these details should come from the
       customers and bookings tables in MySQL.
    ===================================================== */

    const customers = [

        {
            name: "Daniel Okafor",
            email: "daniel.okafor@email.com",
            phone: "+234 801 234 5678",
            bookings: 3,
            last: "26 Nov 2026"
        },

        {
            name: "Samuel James",
            email: "samuel.james@email.com",
            phone: "+234 802 345 6789",
            bookings: 5,
            last: "26 Nov 2026"
        },

        {
            name: "Michael Musa",
            email: "michael.musa@email.com",
            phone: "+234 803 456 7890",
            bookings: 2,
            last: "27 Nov 2026"
        },

        {
            name: "David Eze",
            email: "david.eze@email.com",
            phone: "+234 804 567 8901",
            bookings: 1,
            last: "27 Nov 2026"
        },

        {
            name: "Joshua Bello",
            email: "joshua.bello@email.com",
            phone: "+234 805 678 9012",
            bookings: 4,
            last: "28 Nov 2026"
        },

        {
            name: "Emmanuel Obi",
            email: "emmanuel.obi@email.com",
            phone: "+234 806 789 0123",
            bookings: 2,
            last: "28 Nov 2026"
        }

    ];


    /* =====================================================
       5. HTML ESCAPING FUNCTION

       This function protects customer information before
       inserting it into the page as HTML.

       For example, special characters such as <, > and &
       are converted into safe HTML representations.

       This is particularly important when displaying
       information that may eventually come from users.
    ===================================================== */

    const escapeHTML = value => {

        return String(value).replace(/[&<>"']/g, char => ({

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        })[char]);

    };


    /* =====================================================
       6. ADMIN LOGIN DEMONSTRATION

       When the login form is submitted:

       1. Prevent the browser's normal form submission.
       2. Hide the login screen.
       3. Display the admin dashboard.
       4. Refresh the dashboard information.

       IMPORTANT:
       This does not verify an actual email or password.
       Any non-empty email and password will work.

       Real authentication will be implemented later
       using Flask and a secure backend.
    ===================================================== */

    loginForm.addEventListener("submit", event => {

        // Prevent the page from refreshing after submission.
        event.preventDefault();

        // Hide the login screen.
        loginScreen.hidden = true;

        // Display the dashboard.
        appShell.hidden = false;

        // Display the latest sample records and statistics.
        renderAll();

    });


    /* =====================================================
       7. ADMIN LOGOUT

       Clicking the logout button:

       1. Hides the dashboard.
       2. Displays the login screen.
       3. Clears the login form.

       This is only a frontend demonstration of logout.
    ===================================================== */

    document.getElementById("logout-btn").addEventListener("click", () => {

        // Hide the dashboard.
        appShell.hidden = true;

        // Return to the login screen.
        loginScreen.hidden = false;

        // Clear the email and password fields.
        loginForm.reset();

    });


    /* =====================================================
       8. DASHBOARD PAGE NAVIGATION

       This function controls which dashboard section
       is currently visible.

       viewName represents the selected page:
       - overview
       - bookings
       - customers
       - settings
    ===================================================== */

    function showView(viewName) {

        // Hide every dashboard section.
        document.querySelectorAll(".view").forEach(view => {

            view.classList.remove("active");

        });


        // Display the selected dashboard section.
        const selectedView = document.getElementById(`view-${viewName}`);

        if (!selectedView) return;

        selectedView.classList.add("active");


        // Update the active state of the sidebar buttons.
        document.querySelectorAll(".nav-link").forEach(link => {

            link.classList.toggle(
                "active",
                link.dataset.view === viewName
            );

        });


        // Update the breadcrumb to show the current page.
        document.getElementById("page-breadcrumb").textContent =
            viewName.charAt(0).toUpperCase() + viewName.slice(1);


        // Close the mobile sidebar after a page is selected.
        sidebar.classList.remove("open");

        mobileMenu.setAttribute("aria-expanded", "false");

    }


    /* =====================================================
       9. SIDEBAR NAVIGATION BUTTONS

       Each sidebar button contains a data-view attribute.

       For example:
       data-view="bookings"

       When clicked, JavaScript reads that value and opens
       the corresponding dashboard section.
    ===================================================== */

    document.querySelectorAll(".nav-link").forEach(button => {

        button.addEventListener("click", () => {

            showView(button.dataset.view);

        });

    });


    /* =====================================================
       10. QUICK NAVIGATION BUTTONS

       Some buttons inside the dashboard use data-go.

       For example:
       data-go="bookings"

       These buttons take the administrator directly to
       another dashboard section.
    ===================================================== */

    document.querySelectorAll("[data-go]").forEach(button => {

        button.addEventListener("click", () => {

            showView(button.dataset.go);

        });

    });


    /* =====================================================
       11. MOBILE SIDEBAR TOGGLE

       On smaller screens, the sidebar is initially hidden.

       Clicking the menu button opens or closes it.
    ===================================================== */

    mobileMenu.addEventListener("click", () => {

        const isOpen = sidebar.classList.toggle("open");

        mobileMenu.setAttribute("aria-expanded", String(isOpen));

    });


    /* =====================================================
       12. BOOKING STATUS BADGE

       This function creates the small coloured label
       displayed beside each booking.

       The CSS determines the colour based on the status:

       Pending  = Gold
       Accepted = Green
       Declined = Red
    ===================================================== */

    function statusBadge(status) {

        const safeStatus = escapeHTML(status);

        return `
            <span class="status ${safeStatus.toLowerCase()}">
                ${safeStatus}
            </span>
        `;

    }


    /* =====================================================
       13. BOOKING ACTION BUTTONS

       Pending bookings need an administrator decision.

       Therefore, they display:
       - Accept
       - Decline

       Accepted or declined bookings display a message
       instead of the action buttons.
    ===================================================== */

    function bookingActions(booking) {

        // No action buttons are needed for completed decisions.
        if (booking.status !== "Pending") {

            return '<span class="muted">No action needed</span>';

        }


        // Display the Accept and Decline buttons.
        return `
            <div class="action-group">

                <button
                    class="action-btn accept"
                    data-action="Accepted"
                    data-id="${booking.id}"
                >
                    Accept
                </button>

                <button
                    class="action-btn decline"
                    data-action="Declined"
                    data-id="${booking.id}"
                >
                    Decline
                </button>

            </div>
        `;

    }


    /* =====================================================
       14. BOOKING TABLE ROW GENERATOR

       Instead of manually writing HTML for every booking,
       this function creates the table row automatically.

       includeContact determines whether the customer's
       phone number and booking action buttons are included.

       false = Overview table
       true  = Full bookings table
    ===================================================== */

    function bookingRow(booking, includeContact = false) {

        return `

            <tr>

                <!-- Customer information -->
                <td>
                    <div class="client-cell">

                        <strong>${escapeHTML(booking.name)}</strong>

                        <small>${escapeHTML(booking.email)}</small>

                    </div>
                </td>


                <!-- Display phone number on the full bookings page -->
                ${includeContact
                    ? `<td>${escapeHTML(booking.phone)}</td>`
                    : ""
                }


                <!-- Selected service -->
                <td>${escapeHTML(booking.services)}</td>


                <!-- Selected barber -->
                <td>${escapeHTML(booking.barber)}</td>


                <!-- Appointment date and time -->
                <td>
                    ${escapeHTML(booking.date)}
                    <br>
                    <small>${escapeHTML(booking.time)}</small>
                </td>


                <!-- Current booking status -->
                <td>${statusBadge(booking.status)}</td>


                <!-- Actions or review button -->
                ${includeContact

                    ? `<td>${bookingActions(booking)}</td>`

                    : `<td>
                        <button class="text-btn" data-go="bookings">
                            Review
                        </button>
                    </td>`

                }

            </tr>

        `;

    }


    /* =====================================================
       15. RENDER DASHBOARD OVERVIEW

       This function updates:

       - Total bookings
       - Pending bookings
       - Accepted bookings
       - Total customers
       - Pending bookings counter in the sidebar
       - Recent booking requests table

       The statistics are calculated directly from the
       current JavaScript sample records.
    ===================================================== */

    function renderOverview() {


        // Update total bookings.
        document.getElementById("stat-total").textContent =
            bookings.length;


        // Calculate the number of pending bookings.
        document.getElementById("stat-pending").textContent =
            bookings.filter(booking => booking.status === "Pending").length;


        // Calculate the number of accepted bookings.
        document.getElementById("stat-accepted").textContent =
            bookings.filter(booking => booking.status === "Accepted").length;


        // Display the total number of sample customers.
        document.getElementById("stat-customers").textContent =
            customers.length;


        // Update the pending bookings counter in the sidebar.
        document.getElementById("pending-nav-count").textContent =
            bookings.filter(booking => booking.status === "Pending").length;


        // Get the five most recent records in the sample array.
        const recentBookings = [...bookings].slice(0, 5);


        // Insert the recent bookings into the overview table.
        document.getElementById("overview-bookings").innerHTML =

            recentBookings.map(booking => bookingRow(booking)).join("")

            ||

            '<tr><td colspan="6" class="empty-state">No booking requests yet.</td></tr>';


        // Attach click events to the Review buttons.
        document.querySelectorAll('#overview-bookings [data-go="bookings"]').forEach(button => {

            button.addEventListener("click", () => {

                showView("bookings");

            });

        });

    }


    /* =====================================================
       16. RENDER ALL BOOKINGS

       This function:

       1. Reads the booking search input.
       2. Reads the selected status filter.
       3. Filters the booking records.
       4. Displays the matching records in the table.

       The search checks:
       - Customer name
       - Email
       - Phone number
       - Service
       - Barber
    ===================================================== */

    function renderBookings() {

        // Get the search query and convert it to lowercase.
        const query = document
            .getElementById("booking-search")
            .value
            .trim()
            .toLowerCase();


        // Get the selected booking status filter.
        const filter = document.getElementById("booking-filter").value;


        // Find bookings matching the search and status filter.
        const filteredBookings = bookings.filter(booking => {

            const searchableInformation = [

                booking.name,
                booking.email,
                booking.phone,
                booking.services,
                booking.barber

            ].join(" ").toLowerCase();


            // Check whether the search query matches.
            const matchesQuery = searchableInformation.includes(query);


            // Check whether the selected status matches.
            const matchesStatus =
                filter === "all" || booking.status === filter;


            return matchesQuery && matchesStatus;

        });


        // Display the matching bookings.
        document.getElementById("bookings-table").innerHTML =

            filteredBookings
                .map(booking => bookingRow(booking, true))
                .join("")

            ||

            '<tr><td colspan="7" class="empty-state">No bookings match your search.</td></tr>';

    }


    /* =====================================================
       17. RENDER CUSTOMERS

       This function displays customer records.

       It also supports searching by:
       - Customer name
       - Email address
       - Phone number
    ===================================================== */

    function renderCustomers() {

        // Get the customer's search query.
        const query = document
            .getElementById("customer-search")
            .value
            .trim()
            .toLowerCase();


        // Filter customers according to the search query.
        const filteredCustomers = customers.filter(customer => {

            const searchableInformation = [

                customer.name,
                customer.email,
                customer.phone

            ].join(" ").toLowerCase();


            return searchableInformation.includes(query);

        });


        // Generate the customer table.
        document.getElementById("customers-table").innerHTML =

            filteredCustomers.map(customer => `

                <tr>

                    <td>
                        <div class="client-cell">

                            <strong>${escapeHTML(customer.name)}</strong>

                            <small>Customer</small>

                        </div>
                    </td>

                    <td>${escapeHTML(customer.email)}</td>

                    <td>${escapeHTML(customer.phone)}</td>

                    <td>${customer.bookings}</td>

                    <td>${escapeHTML(customer.last)}</td>

                </tr>

            `).join("")

            ||

            '<tr><td colspan="5" class="empty-state">No customers match your search.</td></tr>';


        // Display the number of customers matching the search.
        document.getElementById("customer-count").textContent =
            `${filteredCustomers.length} customers`;

    }


    /* =====================================================
       18. REFRESH ALL DASHBOARD SECTIONS

       This function calls the three main rendering functions.

       It is useful whenever booking information changes.

       For example, after accepting a booking, the dashboard
       statistics, overview table and bookings table should
       all reflect the updated status.
    ===================================================== */

    function renderAll() {

        renderOverview();

        renderBookings();

        renderCustomers();

    }


    /* =====================================================
       19. BOOKING SEARCH EVENT

       Every time the administrator types into the booking
       search box, the booking table is refreshed.
    ===================================================== */

    document.getElementById("booking-search").addEventListener("input", () => {

        renderBookings();

    });


    /* =====================================================
       20. BOOKING FILTER EVENT

       Every time the administrator selects a different
       booking status, the table is refreshed.
    ===================================================== */

    document.getElementById("booking-filter").addEventListener("change", () => {

        renderBookings();

    });


    /* =====================================================
       21. CUSTOMER SEARCH EVENT

       Every time the administrator types into the customer
       search box, the customer table is refreshed.
    ===================================================== */

    document.getElementById("customer-search").addEventListener("input", () => {

        renderCustomers();

    });


    /* =====================================================
       22. ACCEPT AND DECLINE BOOKINGS

       This section handles clicks on the Accept and Decline
       buttons inside the bookings table.

       Event delegation is used here.

       Instead of attaching a separate event listener to
       every button, one listener is attached to the table.

       This works even when the table is regenerated after
       a search or filter.
    ===================================================== */

    document.getElementById("bookings-table").addEventListener("click", event => {


        // Check whether the clicked element is an action button.
        const button = event.target.closest("button[data-action]");


        // Stop if the click was not on an action button.
        if (!button) return;


        // Find the booking using its unique ID.
        const booking = bookings.find(item => {

            return item.id === Number(button.dataset.id);

        });


        // Stop if the booking does not exist or is no longer pending.
        if (!booking || booking.status !== "Pending") return;


        // Only allow the two expected booking decisions.
        const newStatus = button.dataset.action;

        if (!["Accepted", "Declined"].includes(newStatus)) return;


        // Update the booking status.
        booking.status = newStatus;


        // Refresh all dashboard information.
        renderAll();

    });


    /* =====================================================
       23. BUSINESS SETTINGS FORM

       When the administrator submits the settings form:

       1. Prevent the page from refreshing.
       2. Display a success message.

       IMPORTANT:
       This does not save information permanently.
       The settings are not yet connected to MySQL.
    ===================================================== */

    document.getElementById("settings-form").addEventListener("submit", event => {

        // Prevent the default form submission.
        event.preventDefault();


        // Select the feedback message element.
        const feedback = document.getElementById("settings-feedback");


        // Display a demonstration message.
        feedback.textContent = "Changes applied in this demo.";


        // Clear the message after three seconds.
        window.setTimeout(() => {

            feedback.textContent = "";

        }, 3000);

    });


    /* =====================================================
       24. INITIAL DASHBOARD RENDER

       Run the rendering functions once when the JavaScript
       starts so that the dashboard has its sample records
       ready when the administrator logs in.
    ===================================================== */

    renderAll();


});
