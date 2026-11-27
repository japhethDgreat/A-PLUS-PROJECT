document.addEventListener("DOMContentLoaded", () => {
    const loginScreen = document.getElementById("login-screen");
    const appShell = document.getElementById("app-shell");
    const loginForm = document.getElementById("login-form");
    const sidebar = document.getElementById("sidebar");

    // Illustrative records only. These are not connected to the customer website.
    let bookings = [
        { id: 1, name: "Daniel Okafor", email: "daniel.okafor@email.com", phone: "+234 801 234 5678", services: "Classic Haircut", barber: "Classless Paulinus", date: "26 Nov 2026", time: "10:00 AM", status: "Pending" },
        { id: 2, name: "Samuel James", email: "samuel.james@email.com", phone: "+234 802 345 6789", services: "Haircut, Beard Grooming", barber: "Charismatic Faruq", date: "26 Nov 2026", time: "12:30 PM", status: "Pending" },
        { id: 3, name: "Michael Musa", email: "michael.musa@email.com", phone: "+234 803 456 7890", services: "Facials", barber: "Whimsical Tunde", date: "27 Nov 2026", time: "09:00 AM", status: "Accepted" },
        { id: 4, name: "David Eze", email: "david.eze@email.com", phone: "+234 804 567 8901", services: "Hair Washing", barber: "Nonchalant Gyang", date: "27 Nov 2026", time: "11:00 AM", status: "Pending" },
        { id: 5, name: "Joshua Bello", email: "joshua.bello@email.com", phone: "+234 805 678 9012", services: "Classic Haircut", barber: "Discombobulated Chukwuebuka", date: "28 Nov 2026", time: "01:00 PM", status: "Accepted" },
        { id: 6, name: "Emmanuel Obi", email: "emmanuel.obi@email.com", phone: "+234 806 789 0123", services: "Beard Grooming", barber: "Classless Paulinus", date: "28 Nov 2026", time: "03:00 PM", status: "Declined" },
        { id: 7, name: "Peter Danjuma", email: "peter.danjuma@email.com", phone: "+234 807 890 1234", services: "Hair Dyeing", barber: "Charismatic Faruq", date: "29 Nov 2026", time: "10:30 AM", status: "Accepted" },
        { id: 8, name: "Tobi Akin", email: "tobi.akin@email.com", phone: "+234 808 901 2345", services: "Classic Haircut, Facials", barber: "Whimsical Tunde", date: "29 Nov 2026", time: "02:00 PM", status: "Accepted" }
    ];

    const customers = [
        { name: "Daniel Okafor", email: "daniel.okafor@email.com", phone: "+234 801 234 5678", bookings: 3, last: "26 Nov 2026" },
        { name: "Samuel James", email: "samuel.james@email.com", phone: "+234 802 345 6789", bookings: 5, last: "26 Nov 2026" },
        { name: "Michael Musa", email: "michael.musa@email.com", phone: "+234 803 456 7890", bookings: 2, last: "27 Nov 2026" },
        { name: "David Eze", email: "david.eze@email.com", phone: "+234 804 567 8901", bookings: 1, last: "27 Nov 2026" },
        { name: "Joshua Bello", email: "joshua.bello@email.com", phone: "+234 805 678 9012", bookings: 4, last: "28 Nov 2026" },
        { name: "Emmanuel Obi", email: "emmanuel.obi@email.com", phone: "+234 806 789 0123", bookings: 2, last: "28 Nov 2026" }
    ];

    const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);

    loginForm.addEventListener("submit", event => {
        event.preventDefault();
        // Demo only: this checks that the fields are filled, not that credentials are valid.
        loginScreen.hidden = true;
        appShell.hidden = false;
        renderAll();
    });

    document.getElementById("logout-btn").addEventListener("click", () => {
        appShell.hidden = true;
        loginScreen.hidden = false;
        loginForm.reset();
    });

    function showView(viewName) {
        document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
        document.getElementById(`view-${viewName}`).classList.add("active");
        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.toggle("active", link.dataset.view === viewName);
        });
        document.getElementById("page-breadcrumb").textContent =
            viewName.charAt(0).toUpperCase() + viewName.slice(1);
        sidebar.classList.remove("open");
    }

    document.querySelectorAll(".nav-link").forEach(button => {
        button.addEventListener("click", () => showView(button.dataset.view));
    });
    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => showView(button.dataset.go));
    });

    document.getElementById("mobile-menu").addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    function statusBadge(status) {
        return `<span class="status ${status.toLowerCase()}">${status}</span>`;
    }

    function bookingActions(booking) {
        if (booking.status !== "Pending") return '<span class="muted">No action needed</span>';
        return `<div class="action-group">
            <button class="action-btn accept" data-action="Accepted" data-id="${booking.id}">Accept</button>
            <button class="action-btn decline" data-action="Declined" data-id="${booking.id}">Decline</button>
        </div>`;
    }

    function bookingRow(booking, includeContact = false) {
        return `<tr>
            <td><div class="client-cell"><strong>${escapeHTML(booking.name)}</strong><small>${escapeHTML(booking.email)}</small></div></td>
            ${includeContact ? `<td>${escapeHTML(booking.phone)}</td>` : ""}
            <td>${escapeHTML(booking.services)}</td>
            <td>${escapeHTML(booking.barber)}</td>
            <td>${escapeHTML(booking.date)}<br><small>${escapeHTML(booking.time)}</small></td>
            <td>${statusBadge(booking.status)}</td>
            ${includeContact ? `<td>${bookingActions(booking)}</td>` : `<td><button class="text-btn" data-go="bookings">Review</button></td>`}
        </tr>`;
    }

    function renderOverview() {
        document.getElementById("stat-total").textContent = bookings.length;
        document.getElementById("stat-pending").textContent = bookings.filter(b => b.status === "Pending").length;
        document.getElementById("stat-accepted").textContent = bookings.filter(b => b.status === "Accepted").length;
        document.getElementById("stat-customers").textContent = customers.length;
        document.getElementById("pending-nav-count").textContent = bookings.filter(b => b.status === "Pending").length;

        const recent = [...bookings].slice(0, 5);
        document.getElementById("overview-bookings").innerHTML =
            recent.map(b => bookingRow(b)).join("") ||
            '<tr><td colspan="6" class="empty-state">No booking requests yet.</td></tr>';
        document.querySelectorAll('#overview-bookings [data-go="bookings"]').forEach(button => {
            button.addEventListener("click", () => showView("bookings"));
        });
    }

    function renderBookings() {
        const query = document.getElementById("booking-search").value.trim().toLowerCase();
        const filter = document.getElementById("booking-filter").value;
        const filtered = bookings.filter(b => {
            const matchesQuery = [b.name, b.email, b.phone, b.services, b.barber].join(" ").toLowerCase().includes(query);
            return matchesQuery && (filter === "all" || b.status === filter);
        });
        document.getElementById("bookings-table").innerHTML = filtered.map(b => bookingRow(b, true)).join("") ||
            '<tr><td colspan="7" class="empty-state">No bookings match your search.</td></tr>';
    }

    function renderCustomers() {
        const query = document.getElementById("customer-search").value.trim().toLowerCase();
        const filtered = customers.filter(c =>
            [c.name, c.email, c.phone].join(" ").toLowerCase().includes(query)
        );
        document.getElementById("customers-table").innerHTML = filtered.map(c => `
            <tr>
                <td><div class="client-cell"><strong>${escapeHTML(c.name)}</strong><small>Customer</small></div></td>
                <td>${escapeHTML(c.email)}</td>
                <td>${escapeHTML(c.phone)}</td>
                <td>${c.bookings}</td>
                <td>${escapeHTML(c.last)}</td>
            </tr>`).join("") || '<tr><td colspan="5" class="empty-state">No customers match your search.</td></tr>';
        document.getElementById("customer-count").textContent = `${filtered.length} customers`;
    }

    function renderAll() {
        renderOverview();
        renderBookings();
        renderCustomers();
    }

    document.getElementById("booking-search").addEventListener("input", renderBookings);
    document.getElementById("booking-filter").addEventListener("change", renderBookings);
    document.getElementById("customer-search").addEventListener("input", renderCustomers);

    document.getElementById("bookings-table").addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const booking = bookings.find(item => item.id === Number(button.dataset.id));
        if (!booking || booking.status !== "Pending") return;
        booking.status = button.dataset.action;
        renderAll();
    });

    document.getElementById("settings-form").addEventListener("submit", event => {
        event.preventDefault();
        const feedback = document.getElementById("settings-feedback");
        feedback.textContent = "Changes applied in this demo.";
        window.setTimeout(() => { feedback.textContent = ""; }, 3000);
    });

    renderAll();
});