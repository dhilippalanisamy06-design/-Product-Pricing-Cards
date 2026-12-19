// =====================================
// ELEVATE - PRICING PAGE JAVASCRIPT
// =====================================

// Get billing toggle
const billingToggle = document.getElementById("billingToggle");

// Get all pricing elements
const prices = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note");

// =====================================
// MONTHLY / YEARLY BILLING
// =====================================

function updatePricing() {

    const isYearly = billingToggle
        ? billingToggle.checked
        : false;

    prices.forEach(price => {

        if (isYearly) {
            price.textContent = price.dataset.yearly;
        } else {
            price.textContent = price.dataset.monthly;
        }

    });

    billingNotes.forEach(note => {

        note.textContent = isYearly
            ? "Billed yearly"
            : "Billed monthly";

    });

}

// Listen for billing changes
if (billingToggle) {
    billingToggle.addEventListener("change", updatePricing);
}

// =====================================
// GET STARTED BUTTONS
// =====================================

document.querySelectorAll(".plan-button").forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        // Get selected pricing card
        const planCard = this.closest(".pricing-card");

        if (!planCard) {
            alert("Unable to find the selected plan.");
            return;
        }

        // Get plan name
        const planHeading = planCard.querySelector("h2");

        // Get price element
        const priceElement = planCard.querySelector(".price");

        if (!planHeading || !priceElement) {
            alert("Plan details are missing.");
            return;
        }

        const planName = planHeading.textContent.trim();

        // Check billing type
        const isYearly = billingToggle
            ? billingToggle.checked
            : false;

        // Get selected price
        const price = isYearly
            ? priceElement.dataset.yearly
            : priceElement.dataset.monthly;

        // Open registration page
        const registerURL =
            `register.html?plan=${encodeURIComponent(planName)}&price=${encodeURIComponent(price)}&billing=${isYearly ? "yearly" : "monthly"}`;

        window.location.href = registerURL;

    });

});

// =====================================
// INITIALIZE PRICING
// =====================================

updatePricing();