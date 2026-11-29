
document.addEventListener("DOMContentLoaded", function () {

    // ==================================================
    // 1. SERVICE PRICES AND DURATIONS
    // ==================================================

    const serviceCatalog = {
        "Classic Haircut": {
            shop: 4500,
            home: 7000,
            duration: 45
        },
        "Beard Grooming": {
            shop: 3000,
            home: 5000,
            duration: 30
        },
        "Hair Washing": {
            shop: 2500,
            home: 4000,
            duration: 20
        },
        "Hair Dyeing": {
            shop: 6000,
            home: 9000,
            duration: 60
        },
        "Facial Treatment": {
            shop: 10000,
            home: 15000,
            duration: 60
        },
        "Hair Restoration": {
            shop: 15000,
            home: 22000,
            duration: 90
        },
        "Hair Styling": {
            shop: 5000,
            home: 8000,
            duration: 30
        },
        "Hot Towel Shave": {
            shop: 4500,
            home: 7000,
            duration: 30
        },
        "Scalp Massage": {
            shop: 4000,
            home: 6500,
            duration: 20
        },
        "Manicure": {
            shop: 5000,
            home: 8000,
            duration: 40
        },
        "Deep Pore Cleansing": {
            shop: 9000,
            home: 14000,
            duration: 50
        },
        "Facials": {
            shop: 12000,
            home: 18000,
            duration: 60
        }
    };


    // ==================================================
    // 2. GENERAL SETTINGS
    // ==================================================

    const openingTime = 8;
    const closingTime = 20;

    let selectedServices = [];
    let selectedBarber = null;
    let selectedLocation = "";

    const naira = new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    });

    function formatMoney(amount) {
        return naira.format(amount);
    }

    function formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;

        if (hours === 0) {
            return `${remainingMinutes} minutes`;
        }

        if (remainingMinutes === 0) {
            return `${hours} ${hours === 1 ? "hour" : "hours"}`;
        }

        return `${hours} ${hours === 1 ? "hour" : "hours"} ${remainingMinutes} minutes`;
    }

    function getLocalDate() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function getSelectedPriceType() {
        return selectedLocation === "Home Service" ? "home" : "shop";
    }


    // ==================================================
    // 3. ADD PRICE DISPLAY STYLING
    // ==================================================

    const priceStyles = document.createElement("style");

    priceStyles.textContent = `
        .service-price {
            color: #c49a50;
            font-size: 17px;
            font-weight: bold;
            margin: 12px 0 5px;
        }

        .service-duration {
            color: #aaa;
            font-size: 12px;
            margin-bottom: 15px;
        }

        .price-summary {
            margin-top: 20px;
            padding: 20px;
            background: #202020;
            border: 1px solid #c49a50;
            border-radius: 8px;
            color: white;
        }

        .price-summary p {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            margin: 10px 0;
            font-size: 14px;
        }

        .price-summary strong {
            color: #c49a50;
        }

        .price-summary .total-line {
            border-top: 1px solid #555;
            padding-top: 15px;
            margin-top: 15px;
            font-size: 18px;
            font-weight: bold;
        }

        .booking-price-summary {
            margin-bottom: 20px;
        }

        .booking-price-summary h3 {
            color: #c49a50;
            margin-bottom: 12px;
        }

        .booking-price-summary p {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            margin: 10px 0;
            color: white;
            font-size: 14px;
        }

        .booking-price-summary .total-line {
            border-top: 1px solid #555;
            padding-top: 15px;
            margin-top: 15px;
            font-size: 18px;
            font-weight: bold;
        }

        .booking-price-summary .total-line strong {
            color: #c49a50;
        }

        .time-slot-btn:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }

        .price-note {
            color: #aaa;
            font-size: 12px;
            margin-top: 10px;
            line-height: 1.6;
        }
    `;

    document.head.appendChild(priceStyles);


    // ==================================================
    // 4. NAVIGATION
    // ==================================================

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(navLink => {
                navLink.classList.remove("active");
            });

            this.classList.add("active");

        });

    });


    // ==================================================
    // 5. GET HTML ELEMENTS
    // ==================================================

    const serviceButtons = document.querySelectorAll(".add-service-btn");

    const selectedServicesList =
        document.getElementById("selected-services");

    const selectionMessage =
        document.getElementById("selection-message");

    const clearServicesButton =
        document.getElementById("clear-services");

    const bookingServicesList =
        document.getElementById("booking-services");

    const selectedServicesName =
        document.getElementById("selectedServicesName");

    const barberCards =
        document.querySelectorAll(".barber-card");

    const selectedBarberName =
        document.getElementById("selected-barber-name");

    const finalBookingAction =
        document.getElementById("final-booking-action");

    const proceedBookingButton =
        document.getElementById("proceed-booking");

    const bookingFormContainer =
        document.getElementById("booking-form-container");

    const bookingForm =
        document.getElementById("booking-form");

    const appointmentDate =
        document.getElementById("appointment-date");

    const appointmentTimeInput =
        document.getElementById("appointment-time");

    const timeSlotsContainer =
        document.getElementById("appointment-time-slots");

    const timeSlotMessage =
        document.getElementById("time-slot-message");

    const customerName =
        document.getElementById("customer-name");

    const customerPhone =
        document.getElementById("customer-phone");

    const customerEmail =
        document.getElementById("customer-email");

    const locationButtons =
        document.querySelectorAll(".location-option");

    const locationMessage =
        document.getElementById("location-message");

    const homeAddressContainer =
        document.getElementById("home-address-container");

    const homeAddress =
        document.getElementById("home-address");


    // ==================================================
    // 6. CREATE PRICE SUMMARY ELEMENTS
    // ==================================================

    // MAIN SERVICE SELECTION SUMMARY

    const selectionSummary =
        document.querySelector(".selection-summary");

    const mainPriceSummary =
        document.createElement("div");

    mainPriceSummary.className = "price-summary";
    mainPriceSummary.id = "main-price-summary";

    selectionSummary.appendChild(mainPriceSummary);


    // BOOKING FORM PRICE SUMMARY

    const bookingSelection =
        document.querySelector(".booking-selection");

    const bookingPriceSummary =
        document.createElement("div");

    bookingPriceSummary.className =
        "price-summary booking-price-summary";

    bookingPriceSummary.id = "booking-price-summary";

    bookingSelection.appendChild(bookingPriceSummary);


    // ==================================================
    // 7. CALCULATE TOTAL PRICE
    // ==================================================

    function getTotalPrice() {

        const priceType = getSelectedPriceType();

        return selectedServices.reduce((total, service) => {

            return total + serviceCatalog[service][priceType];

        }, 0);

    }


    // ==================================================
    // 8. CALCULATE TOTAL DURATION
    // ==================================================

    function getAppointmentDuration() {

        return selectedServices.reduce((total, service) => {

            return total + serviceCatalog[service].duration;

        }, 0);

    }


    // ==================================================
    // 9. DISPLAY SERVICE PRICES ON SERVICE CARDS
    // ==================================================

    function displayServiceCardPrices() {

        serviceButtons.forEach(button => {

            const service = button.dataset.service;

            const serviceCard =
                button.closest(".service-card");

            if (!serviceCatalog[service] || !serviceCard) {
                return;
            }

            let priceDisplay =
                serviceCard.querySelector(".service-price");

            let durationDisplay =
                serviceCard.querySelector(".service-duration");

            if (!priceDisplay) {

                priceDisplay = document.createElement("p");

                priceDisplay.className = "service-price";

                button.parentElement.insertBefore(
                    priceDisplay,
                    button
                );

            }

            if (!durationDisplay) {

                durationDisplay = document.createElement("p");

                durationDisplay.className = "service-duration";

                button.parentElement.insertBefore(
                    durationDisplay,
                    button
                );

            }

            const priceType = getSelectedPriceType();

            priceDisplay.textContent =
                `${formatMoney(serviceCatalog[service][priceType])} — ${selectedLocation === "Home Service" ? "Home Service" : "Shop Visit"}`;

            durationDisplay.textContent =
                `Estimated duration: ${formatDuration(serviceCatalog[service].duration)}`;

        });

    }


    // ==================================================
    // 10. UPDATE PRICE SUMMARIES
    // ==================================================

    function updatePriceSummaries() {

        const total = getTotalPrice();

        const duration = getAppointmentDuration();

        const priceType = getSelectedPriceType();

        if (selectedServices.length === 0) {

            mainPriceSummary.innerHTML = `
                <p>
                    <span>Estimated total</span>
                    <strong>${formatMoney(0)}</strong>
                </p>
                <p class="price-note">
                    Add services to calculate your total.
                </p>
            `;

            bookingPriceSummary.innerHTML = `
                <p>
                    <span>Estimated total</span>
                    <strong>${formatMoney(0)}</strong>
                </p>
            `;

            return;

        }

        mainPriceSummary.innerHTML = `
            <p>
                <span>Service location</span>
                <strong>${selectedLocation || "Shop Visit (default estimate)"}</strong>
            </p>

            <p>
                <span>Number of services</span>
                <strong>${selectedServices.length}</strong>
            </p>

            <p>
                <span>Estimated duration</span>
                <strong>${formatDuration(duration)}</strong>
            </p>

            <p class="total-line">
                <span>Estimated total</span>
                <strong>${formatMoney(total)}</strong>
            </p>

            <p class="price-note">
                ${selectedLocation === "Home Service"
                    ? "Home service prices are displayed. Travel charges, if applicable, are not included."
                    : "Shop visit prices are displayed."}
            </p>
        `;

        const serviceRows = selectedServices.map(service => {

            return `
                <p>
                    <span>${service}</span>
                    <strong>${formatMoney(serviceCatalog[service][priceType])}</strong>
                </p>
            `;

        }).join("");

        bookingPriceSummary.innerHTML = `
            ${serviceRows}

            <p>
                <span>Estimated duration</span>
                <strong>${formatDuration(duration)}</strong>
            </p>

            <p>
                <span>Service location</span>
                <strong>${selectedLocation || "Not selected"}</strong>
            </p>

            <p class="total-line">
                <span>Estimated total</span>
                <strong>${formatMoney(total)}</strong>
            </p>

            <p class="price-note">
                This is an estimated service total. Payment will be handled when an online payment system is connected.
            </p>
        `;

    }


    // ==================================================
    // 11. APPOINTMENT TIME FORMATTING
    // ==================================================

    function formatTime(hour) {

        const period = hour >= 12 ? "PM" : "AM";

        const displayHour = hour % 12 || 12;

        return `${displayHour}:00 ${period}`;

    }


    // ==================================================
    // 12. CHECK IF AN APPOINTMENT TIME IS VALID
    // ==================================================

    function isTimeAvailable(hour, dateValue) {

        const duration = getAppointmentDuration();

        const now = new Date();

        const appointmentEndMinutes =
            (hour * 60) + duration;

        const closingMinutes =
            closingTime * 60;

        // Appointment must finish before closing.

        if (
            hour < openingTime ||
            appointmentEndMinutes > closingMinutes
        ) {
            return false;
        }

        // For today's date, do not show times that have passed.

        if (dateValue === getLocalDate()) {

            const currentMinutes =
                now.getHours() * 60 + now.getMinutes();

            const appointmentStartMinutes = hour * 60;

            if (appointmentStartMinutes <= currentMinutes) {
                return false;
            }

        }

        return true;

    }


    // ==================================================
    // 13. GENERATE APPOINTMENT TIME SLOTS
    // ==================================================

    function renderTimeSlots() {

        if (!timeSlotsContainer || !timeSlotMessage) {
            return;
        }

        timeSlotsContainer.innerHTML = "";

        appointmentTimeInput.value = "";

        const duration = getAppointmentDuration();

        const dateValue = appointmentDate.value;

        if (selectedServices.length === 0) {

            timeSlotMessage.textContent =
                "Select your services first to view available times.";

            return;

        }

        if (!dateValue) {

            timeSlotMessage.textContent =
                "Please select an appointment date first.";

            return;

        }

        if (dateValue < getLocalDate()) {

            timeSlotMessage.textContent =
                "Please select today or a future date.";

            return;

        }

        let availableSlots = 0;

        for (let hour = openingTime; hour < closingTime; hour++) {

            if (!isTimeAvailable(hour, dateValue)) {
                continue;
            }

            availableSlots++;

            const button = document.createElement("button");

            button.type = "button";

            button.className = "time-slot-btn";

            button.textContent = formatTime(hour);

            button.dataset.time =
                `${String(hour).padStart(2, "0")}:00`;

            button.addEventListener("click", function () {

                document.querySelectorAll(".time-slot-btn").forEach(slot => {

                    slot.classList.remove("selected");

                });

                this.classList.add("selected");

                appointmentTimeInput.value = this.dataset.time;

                timeSlotMessage.textContent =
                    `Selected appointment time: ${this.textContent}`;

            });

            timeSlotsContainer.appendChild(button);

        }

        if (availableSlots === 0) {

            timeSlotMessage.textContent =
                "There are no remaining appointment times for this date. Please choose another date.";

            return;

        }

        timeSlotMessage.textContent =
            "Choose your preferred appointment time.";

    }


    // ==================================================
    // 14. UPDATE SERVICE DISPLAY
    // ==================================================

    function updateServicesDisplay() {

        selectedServicesList.innerHTML = "";

        bookingServicesList.innerHTML = "";

        if (selectedServices.length === 0) {

            selectionMessage.textContent =
                "You haven't selected any services yet.";

            selectedServicesName.textContent =
                "No services selected.";

            selectedServicesName.classList.add("empty-services");

        } else {

            selectionMessage.textContent =
                "Your selected services are listed below.";

            selectedServicesName.textContent = "";

            selectedServicesName.classList.remove("empty-services");

            const priceType = getSelectedPriceType();

            selectedServices.forEach(service => {

                // MAIN SELECTION SUMMARY

                const li = document.createElement("li");

                const serviceText = document.createElement("span");

                serviceText.textContent =
                    `${service} — ${formatMoney(serviceCatalog[service][priceType])}`;

                const removeButton =
                    document.createElement("button");

                removeButton.textContent = "REMOVE";

                removeButton.className = "remove-service";

                removeButton.type = "button";

                removeButton.addEventListener("click", function () {

                    removeService(service);

                });

                li.appendChild(serviceText);

                li.appendChild(removeButton);

                selectedServicesList.appendChild(li);


                // BOOKING FORM SERVICE DISPLAY

                const bookingLi = document.createElement("li");

                bookingLi.textContent =
                    `${service} — ${formatMoney(serviceCatalog[service][priceType])}`;

                bookingServicesList.appendChild(bookingLi);

            });

        }

        displayServiceCardPrices();

        updatePriceSummaries();

        renderTimeSlots();

    }


    // ==================================================
    // 15. ADD OR REMOVE SERVICES
    // ==================================================

    function removeService(service) {

        selectedServices =
            selectedServices.filter(item => item !== service);

        serviceButtons.forEach(button => {

            if (button.dataset.service === service) {

                button.classList.remove("selected");

                button.textContent = "ADD TO SELECTION +";

            }

        });

        updateServicesDisplay();

        updateBookingAvailability();

    }


    serviceButtons.forEach(button => {

        button.addEventListener("click", function () {

            const service = this.dataset.service;

            if (!serviceCatalog[service]) {
                return;
            }

            if (selectedServices.includes(service)) {

                removeService(service);

            } else {

                selectedServices.push(service);

                this.classList.add("selected");

                this.textContent = "ADDED ✓";

                updateServicesDisplay();

                updateBookingAvailability();

            }

        });

    });


    // ==================================================
    // 16. CLEAR ALL SERVICES
    // ==================================================

    clearServicesButton.addEventListener("click", function () {

        selectedServices = [];

        serviceButtons.forEach(button => {

            button.classList.remove("selected");

            button.textContent = "ADD TO SELECTION +";

        });

        updateServicesDisplay();

        updateBookingAvailability();

    });


    // ==================================================
    // 17. BARBER SELECTION
    // ==================================================

    barberCards.forEach(card => {

        const button =
            card.querySelector(".select-barber-btn");

        button.addEventListener("click", function () {

            const barber = card.dataset.barber;

            // DESELECT CURRENT BARBER

            if (selectedBarber === barber) {

                selectedBarber = null;

                card.classList.remove("chosen-barber");

                button.textContent = "SELECT BARBER";

                selectedBarberName.textContent =
                    "No barber selected.";

                updateBookingAvailability();

                return;

            }

            // REMOVE PREVIOUS BARBER SELECTION

            barberCards.forEach(otherCard => {

                otherCard.classList.remove("chosen-barber");

                const otherButton =
                    otherCard.querySelector(".select-barber-btn");

                otherButton.textContent = "SELECT BARBER";

            });

            // SELECT NEW BARBER

            selectedBarber = barber;

            card.classList.add("chosen-barber");

            button.textContent = "BARBER SELECTED ✓";

            selectedBarberName.textContent = selectedBarber;

            updateBookingAvailability();

        });

    });


    // ==================================================
    // 18. BOOKING AVAILABILITY
    // ==================================================

    function updateBookingAvailability() {

        if (
            selectedServices.length > 0 &&
            selectedBarber !== null
        ) {

            finalBookingAction.hidden = false;

        } else {

            finalBookingAction.hidden = true;

            bookingFormContainer.hidden = true;

        }

    }


    // ==================================================
    // 19. PROCEED TO BOOKING
    // ==================================================

    proceedBookingButton.addEventListener("click", function () {

        if (
            selectedServices.length === 0 ||
            selectedBarber === null
        ) {

            alert("Please select at least one service and a barber.");

            return;

        }

        updateServicesDisplay();

        selectedBarberName.textContent = selectedBarber;

        bookingFormContainer.hidden = false;

        bookingFormContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    // ==================================================
    // 20. APPOINTMENT DATE VALIDATION
    // ==================================================

    appointmentDate.min = getLocalDate();

    appointmentDate.addEventListener("change", function () {

        if (this.value < getLocalDate()) {

            alert("You cannot select a date in the past.");

            this.value = "";

        }

        renderTimeSlots();

    });


    // ==================================================
    // 21. SHOP VISIT / HOME SERVICE
    // ==================================================

    function updateLocationSelection(location) {

        selectedLocation = location;

        locationButtons.forEach(button => {

            const isSelected =
                button.dataset.location === selectedLocation;

            button.classList.toggle("active", isSelected);

            button.setAttribute(
                "aria-pressed",
                isSelected ? "true" : "false"
            );

        });

        if (selectedLocation === "Home Service") {

            homeAddressContainer.hidden = false;

            homeAddress.disabled = false;

            homeAddress.required = true;

            locationMessage.textContent =
                "Home Service selected. Please enter your home address.";

        } else if (selectedLocation === "Shop Visit") {

            homeAddressContainer.hidden = true;

            homeAddress.disabled = true;

            homeAddress.required = false;

            homeAddress.value = "";

            locationMessage.textContent =
                "Shop Visit selected. We look forward to welcoming you at our salon.";

        }

        // Update prices when the customer changes location.

        updateServicesDisplay();

    }


    locationButtons.forEach(button => {

        button.addEventListener("click", function () {

            updateLocationSelection(this.dataset.location);

        });

    });


    // INITIAL LOCATION SETUP

    homeAddressContainer.hidden = true;

    homeAddress.disabled = true;

    homeAddress.required = false;


    // ==================================================
    // 22. PHONE NUMBER VALIDATION
    // ==================================================

    customerPhone.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "").slice(0, 11);

    });


    // ==================================================
    // 23. FINAL APPOINTMENT TIME VALIDATION
    // ==================================================

    function validateSelectedTime() {

        const time = appointmentTimeInput.value;

        if (!time) {
            return false;
        }

        const hour = Number(time.split(":")[0]);

        return isTimeAvailable(hour, appointmentDate.value);

    }


    // ==================================================
    // 24. BOOKING FORM SUBMISSION
    // ==================================================

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // CHECK SERVICES

        if (selectedServices.length === 0) {

            alert("Please select at least one service.");

            return;

        }

        // CHECK BARBER

        if (selectedBarber === null) {

            alert("Please select a barber.");

            return;

        }

        // CHECK LOCATION

        if (!selectedLocation) {

            alert("Please select either Shop Visit or Home Service.");

            locationMessage.textContent =
                "Please select where you would like your service.";

            return;

        }

        // CHECK HOME ADDRESS

        if (
            selectedLocation === "Home Service" &&
            !homeAddress.value.trim()
        ) {

            alert("Please enter your home address.");

            homeAddress.focus();

            return;

        }

        // CHECK DATE

        if (
            !appointmentDate.value ||
            appointmentDate.value < getLocalDate()
        ) {

            alert("Please select today or a future date.");

            appointmentDate.focus();

            return;

        }

        // CHECK PHONE NUMBER

        const phoneNumber = customerPhone.value.trim();

        if (!/^\d{11}$/.test(phoneNumber)) {

            alert("Your phone number must contain exactly 11 digits.");

            customerPhone.focus();

            return;

        }

        // CHECK CUSTOMER DETAILS

        const customerNameValue =
            customerName.value.trim();

        const customerEmailAddress =
            customerEmail.value.trim();

        if (!customerNameValue) {

            alert("Please enter your full name.");

            customerName.focus();

            return;

        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(customerEmailAddress)) {

            alert("Please enter a valid email address.");

            customerEmail.focus();

            return;

        }

        // CHECK APPOINTMENT TIME

        if (!validateSelectedTime()) {

            alert(
                "Please select a valid appointment time. " +
                "The selected time may have passed or may no longer fit within our opening hours."
            );

            renderTimeSlots();

            return;

        }

        // COLLECT APPOINTMENT DETAILS

        const time = appointmentTimeInput.value;

        const totalPrice = getTotalPrice();

        const duration = getAppointmentDuration();

        const bookingDetails = {

            customerName: customerNameValue,

            customerPhone: phoneNumber,

            customerEmail: customerEmailAddress,

            services: selectedServices.map(service => ({

                name: service,

                price: serviceCatalog[service][getSelectedPriceType()],

                duration: serviceCatalog[service].duration

            })),

            barber: selectedBarber,

            serviceLocation: selectedLocation,

            homeAddress: selectedLocation === "Home Service"
                ? homeAddress.value.trim()
                : "Not applicable",

            appointmentDate: appointmentDate.value,

            appointmentTime: time,

            appointmentDurationMinutes: duration,

            appointmentDuration: formatDuration(duration),

            totalPrice: totalPrice,

            currency: "NGN",

            paymentStatus: "Not paid",

            bookingStatus: "Pending backend submission"

        };


        // DISPLAY BOOKING DETAILS IN CONSOLE

        console.log("Cuts & Crown Booking Details:", bookingDetails);


        // FRONTEND DEMONSTRATION MESSAGE

        alert(
            "Your booking details have been collected successfully!\n\n" +
            "Services: " + selectedServices.join(", ") + "\n" +
            "Barber: " + selectedBarber + "\n" +
            "Location: " + selectedLocation + "\n" +
            "Date: " + appointmentDate.value + "\n" +
            "Time: " + time + "\n" +
            "Duration: " + formatDuration(duration) + "\n" +
            "Estimated Total: " + formatMoney(totalPrice) +
            "\n\n" +
            "IMPORTANT: This is currently a frontend demonstration. " +
            "Your booking has NOT yet been saved, and no payment has been collected. " +
            "The Flask and MySQL backend will handle actual bookings and payment integration."
        );

    });


    // ==================================================
    // 25. INITIAL PAGE SETUP
    // ==================================================

    displayServiceCardPrices();

    updateServicesDisplay();

});
