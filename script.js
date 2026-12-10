// Get billing toggle
const billingToggle = document.getElementById("billing-toggle");

// Get billing labels
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");

// Get all price elements
const prices = document.querySelectorAll(".amount");

// Get all billing info elements
const billingInfo = document.querySelectorAll(".billing-info");

// Get all period elements
const periods = document.querySelectorAll(".period");

// Billing Toggle Function
billingToggle.addEventListener("change", function () {

    if (billingToggle.checked) {

        // Yearly Billing
        monthlyLabel.classList.remove("active");
        yearlyLabel.classList.add("active");

        prices.forEach(function (price) {
            price.textContent = price.dataset.yearly;
        });

        billingInfo.forEach(function (info) {
            info.textContent = "Billed yearly";
        });

        periods.forEach(function (period) {
            period.textContent = "/month";
        });

    } else {

        // Monthly Billing
        yearlyLabel.classList.remove("active");
        monthlyLabel.classList.add("active");

        prices.forEach(function (price) {
            price.textContent = price.dataset.monthly;
        });

        billingInfo.forEach(function (info) {
            info.textContent = "Billed monthly";
        });

        periods.forEach(function (period) {
            period.textContent = "/month";
        });

    }

});


// Get Started Buttons
const planButtons = document.querySelectorAll(".plan-button");

planButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const planName = this.closest(".pricing-card").querySelector("h2").textContent;

        alert("You selected the " + planName + " plan!");

    });

});