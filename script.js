
document.addEventListener("DOMContentLoaded", function () {


    // ==================================================
    // 1. NAVIGATION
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
    // 2. SERVICES SELECTION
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

    const appointmentDurationDisplay =
        document.getElementById("appointment-duration");

    let selectedServices = [];


    // ==================================================
    // 3. APPOINTMENT DURATION CALCULATION
    // ==================================================

    function getAppointmentDuration() {

        const serviceCount = selectedServices.length;

        if (serviceCount === 0) {
            return 0;
        }

        if (serviceCount === 1) {
            return 1;
        }

        if (serviceCount === 2) {
            return 2;
        }

        return 3;

    }


    function updateAppointmentDuration() {

        if (!appointmentDurationDisplay) {
            return;
        }

        const duration = getAppointmentDuration();

        if (duration === 0) {

            appointmentDurationDisplay.textContent =
                "Select services to see appointment duration.";

            return;

        }

        appointmentDurationDisplay.textContent =
            `Estimated Appointment Duration: ${duration} ${duration === 1 ? "hour" : "hours"}`;

    }


    // ==================================================
    // 4. APPOINTMENT TIME SLOTS
    // ==================================================

    const timeSlotsContainer =
        document.getElementById("appointment-time-slots");

    const timeSlotMessage =
        document.getElementById("time-slot-message");

    const appointmentTimeInput =
        document.getElementById("appointment-time");


    // SALON OPENING AND CLOSING HOURS

    const openingTime = 9;
    const closingTime = 18;


    // CONVERT 24-HOUR TIME TO 12-HOUR DISPLAY

    function formatTime(hour) {

        const period = hour >= 12 ? "PM" : "AM";

        const displayHour = hour % 12 || 12;

        return `${displayHour}:00 ${period}`;

    }


    // GENERATE AVAILABLE TIME SLOTS

    function renderTimeSlots() {

        if (!timeSlotsContainer || !timeSlotMessage || !appointmentTimeInput) {
            return;
        }

        timeSlotsContainer.innerHTML = "";

        appointmentTimeInput.value = "";

        const duration = getAppointmentDuration();


        // CHECK IF SERVICES HAVE BEEN SELECTED

        if (duration === 0) {

            timeSlotMessage.textContent =
                "Select your services first to view available times.";

            return;

        }


        // CALCULATE LATEST STARTING TIME

        const latestStartTime = closingTime - duration;


        // GENERATE HOURLY TIME SLOTS

        for (
            let hour = openingTime;
            hour <= latestStartTime;
            hour++
        ) {

            const button = document.createElement("button");

            button.type = "button";

            button.classList.add("time-slot-btn");

            button.textContent = formatTime(hour);

            button.dataset.time =
                `${String(hour).padStart(2, "0")}:00`;


            // SELECT APPOINTMENT TIME

            button.addEventListener("click", function () {

                document.querySelectorAll(".time-slot-btn").forEach(slot => {

                    slot.classList.remove("selected");

                });


                this.classList.add("selected");

                appointmentTimeInput.value = this.dataset.time;

                timeSlotMessage.textContent =
                    `Selected appointment time: ${formatTime(hour)}`;

            });


            timeSlotsContainer.appendChild(button);

        }


        timeSlotMessage.textContent =
            "Choose your preferred appointment time.";

    }


    // ==================================================
    // 5. UPDATE SERVICE DISPLAY
    // ==================================================

    function updateServicesDisplay() {

        selectedServicesList.innerHTML = "";

        bookingServicesList.innerHTML = "";

        updateAppointmentDuration();

        renderTimeSlots();


        // NO SERVICES SELECTED

        if (selectedServices.length === 0) {

            selectionMessage.textContent =
                "You haven't selected any services yet.";

            selectedServicesName.textContent =
                "No services selected.";

            selectedServicesName.classList.add("empty-services");

            return;

        }


        // SERVICES SELECTED

        selectionMessage.textContent =
            "Your selected services are listed below.";

        selectedServicesName.textContent = "";

        selectedServicesName.classList.remove("empty-services");


        selectedServices.forEach(service => {


            // MAIN SELECTION SUMMARY

            const li = document.createElement("li");

            const serviceText = document.createElement("span");

            serviceText.textContent = service;


            // REMOVE SERVICE BUTTON

            const removeButton = document.createElement("button");

            removeButton.textContent = "REMOVE";

            removeButton.classList.add("remove-service");

            removeButton.type = "button";


            removeButton.addEventListener("click", function () {

                removeService(service);

            });


            li.appendChild(serviceText);

            li.appendChild(removeButton);

            selectedServicesList.appendChild(li);


            // BOOKING FORM SERVICE DISPLAY

            const bookingLi = document.createElement("li");

            bookingLi.textContent = service;

            bookingServicesList.appendChild(bookingLi);

        });

    }


    // ==================================================
    // 6. ADD OR REMOVE SERVICE
    // ==================================================

    function removeService(service) {

        selectedServices = selectedServices.filter(item => item !== service);


        serviceButtons.forEach(button => {

            if (button.dataset.service === service) {

                button.classList.remove("selected");

                button.textContent = "ADD TO SELECTION +";

            }

        });


        updateServicesDisplay();

        updateBookingAvailability();

    }


    // ADD SERVICES

    serviceButtons.forEach(button => {

        button.addEventListener("click", function () {

            const service = this.dataset.service;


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
    // 7. CLEAR ALL SERVICES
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
    // 8. BARBER SELECTION
    // ==================================================

    const barberCards = document.querySelectorAll(".barber-card");

    const selectedBarberName =
        document.getElementById("selected-barber-name");

    let selectedBarber = null;


    barberCards.forEach(card => {

        const button = card.querySelector(".select-barber-btn");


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
    // 9. PROCEED TO BOOKING
    // ==================================================

    const finalBookingAction =
        document.getElementById("final-booking-action");

    const proceedBookingButton =
        document.getElementById("proceed-booking");

    const bookingFormContainer =
        document.getElementById("booking-form-container");


    // CHECK BOOKING REQUIREMENTS

    function updateBookingAvailability() {

        if (selectedServices.length > 0 && selectedBarber !== null) {

            finalBookingAction.hidden = false;

        } else {

            finalBookingAction.hidden = true;

            bookingFormContainer.hidden = true;

        }

    }


    // OPEN BOOKING FORM

    proceedBookingButton.addEventListener("click", function () {

        if (selectedServices.length === 0 || selectedBarber === null) {

            alert("Please select at least one service and a barber.");

            return;

        }


        // UPDATE BOOKING SUMMARY

        updateServicesDisplay();

        selectedBarberName.textContent = selectedBarber;


        // SHOW BOOKING FORM

        bookingFormContainer.hidden = false;


        // SCROLL TO BOOKING FORM

        bookingFormContainer.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });


    // ==================================================
    // 10. APPOINTMENT DATE VALIDATION
    // ==================================================

    const appointmentDate =
        document.getElementById("appointment-date");


    // GET TODAY'S LOCAL DATE

    function getLocalDate() {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    // PREVENT PAST DATE SELECTION

    appointmentDate.min = getLocalDate();


    // ==================================================
    // 11. BOOKING FORM AND CUSTOMER DETAILS
    // ==================================================

    const bookingForm =
        document.getElementById("booking-form");

    const customerName =
        document.getElementById("customer-name");

    const customerPhone =
        document.getElementById("customer-phone");

    const customerEmail =
        document.getElementById("customer-email");


    // ==================================================
    // 12. SHOP VISIT / HOME SERVICE SELECTION
    // ==================================================

    const locationButtons =
        document.querySelectorAll(".location-option");

    const locationMessage =
        document.getElementById("location-message");

    const homeAddressContainer =
        document.getElementById("home-address-container");

    const homeAddress =
        document.getElementById("home-address");


    // TRACK SELECTED LOCATION

    let selectedLocation = "";


    // UPDATE LOCATION SELECTION

    function updateLocationSelection(location) {

        selectedLocation = location;


        // UPDATE BUTTON APPEARANCE

        locationButtons.forEach(button => {

            const isSelected =
                button.dataset.location === selectedLocation;

            button.classList.toggle("active", isSelected);

            button.setAttribute(
                "aria-pressed",
                isSelected ? "true" : "false"
            );

        });


        // HOME SERVICE SELECTED

        if (selectedLocation === "Home Service") {

            homeAddressContainer.hidden = false;

            homeAddress.disabled = false;

            homeAddress.required = true;

            locationMessage.textContent =
                "Home Service selected. Please enter your home address.";

        }


        // SHOP VISIT SELECTED

        else if (selectedLocation === "Shop Visit") {

            homeAddressContainer.hidden = true;

            homeAddress.disabled = true;

            homeAddress.required = false;

            homeAddress.value = "";

            locationMessage.textContent =
                "Shop Visit selected. We look forward to welcoming you at our salon.";

        }

    }


    // LOCATION BUTTON EVENT LISTENERS

    locationButtons.forEach(button => {

        button.addEventListener("click", function () {

            const location = this.dataset.location;

            updateLocationSelection(location);

        });

    });


    // INITIAL LOCATION FIELD SETUP

    homeAddressContainer.hidden = true;

    homeAddress.disabled = true;

    homeAddress.required = false;


    // ==================================================
    // 13. PHONE NUMBER VALIDATION
    // ==================================================

    customerPhone.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "").slice(0, 11);

    });


    // ==================================================
    // 14. BOOKING SUBMISSION
    // ==================================================

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // CHECK SERVICE SELECTION

        if (selectedServices.length === 0) {

            alert("Please select at least one service.");

            return;

        }


        // CHECK BARBER SELECTION

        if (selectedBarber === null) {

            alert("Please select a barber.");

            return;

        }


        // CHECK SERVICE LOCATION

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


        // CHECK APPOINTMENT DATE

        if (!appointmentDate.value || appointmentDate.value < getLocalDate()) {

            alert("Please select today or a future date.");

            appointmentDate.value = "";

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


        // COLLECT CUSTOMER DETAILS

        const customerNameValue = customerName.value.trim();

        const customerPhoneNumber = phoneNumber;

        const customerEmailAddress = customerEmail.value.trim();

        const date = appointmentDate.value;

        const time = appointmentTimeInput.value;


        // CHECK REQUIRED DETAILS

        if (
            !customerNameValue ||
            !customerPhoneNumber ||
            !customerEmailAddress ||
            !date ||
            !time
        ) {

            alert("Please complete all booking fields.");

            return;

        }


        // ==================================================
        // 15. APPOINTMENT TIME VALIDATION
        // ==================================================

        const selectedHour = Number(time.split(":")[0]);

        const appointmentDuration = getAppointmentDuration();

        const appointmentEndTime = selectedHour + appointmentDuration;


        // ENSURE APPOINTMENT FALLS WITHIN SALON HOURS

        if (
            selectedHour < openingTime ||
            appointmentEndTime > closingTime
        ) {

            alert(
                "Appointments must start between 9:00 AM and 6:00 PM " +
                "and finish no later than 6:00 PM."
            );

            appointmentTimeInput.value = "";

            renderTimeSlots();

            return;

        }


        // ==================================================
        // 16. EMAIL VALIDATION
        // ==================================================

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(customerEmailAddress)) {

            alert("Please enter a valid email address.");

            customerEmail.focus();

            return;

        }


        // ==================================================
        // 17. BOOKING DETAILS
        // ==================================================

        const bookingDetails = {

            customerName: customerNameValue,

            customerPhone: customerPhoneNumber,

            customerEmail: customerEmailAddress,

            services: [...selectedServices],

            barber: selectedBarber,

            serviceLocation: selectedLocation,

            homeAddress: selectedLocation === "Home Service"
                ? homeAddress.value.trim()
                : "Not applicable",

            appointmentDate: date,

            appointmentTime: time,

            appointmentDuration: appointmentDuration,

            appointmentDurationText:
                `${appointmentDuration} ${appointmentDuration === 1 ? "hour" : "hours"}`

        };


        // ==================================================
        // 18. FRONTEND BOOKING TEST
        // ==================================================

        console.log("Booking Details:", bookingDetails);


        alert(
            "Your booking details have been collected successfully. " +
            "The actual booking submission and email notifications " +
            "will be connected when the backend is implemented."
        );

    });


    // ==================================================
    // 19. INITIAL PAGE SETUP
    // ==================================================

    updateServicesDisplay();

});
