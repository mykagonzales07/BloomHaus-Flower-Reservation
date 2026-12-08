
const form = document.getElementById('reserveForm');

// Hide reservation summary when the page first loads
document.getElementById('summaryPopup').style.display = "none";

// Get today's date using local time
function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Get minimum claiming date (2 days from today)
function getMinimumDate() {
    const today = new Date();

    today.setHours(0, 0, 0, 0);
    today.setDate(today.getDate() + 2);

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Set minimum date in the date picker
const dateInput = form.querySelector('input[name="date"]');

dateInput.min = getMinimumDate();

// Reservation form submission
form.addEventListener('submit', function(event) {

    event.preventDefault();

    const name = form.fullname.value;
    const email = form.email.value;
    const contact = form.contact.value;
    const date = form.date.value;

    // Check if a flower is selected
    const flowers = form.querySelectorAll(
        'input[name="flowers"]:checked'
    );

    if (flowers.length === 0) {
        alert("Please choose at least one flower.");
        return;
    }

    const selectedFlowers = [];

    flowers.forEach(function(flower) {
        selectedFlowers.push(flower.value);
    });

    // Check quantity
    const quantity = Number(form.quantity.value);

    if (
        form.quantity.value === "" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
    ) {
        alert("Quantity must be between 1 and 10 only.");
        return;
    }

    // Check claiming date
    const minimumDate = getMinimumDate();

    if (date < minimumDate) {
        alert("Claiming date must be at least 2 days in advance.");
        return;
    }

    // Get arrangement and price
    const arrangement = form.arrangement;

    const arrangementName =
        arrangement.options[arrangement.selectedIndex].text;

    const price = Number(arrangement.value);

    // Calculate total price
    const total = price * quantity;

    // Format claiming date
    const formattedDate = new Date(
        date + "T00:00:00"
    ).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // Display reservation summary
    const summaryDetails =
        document.getElementById('summaryDetails');

    summaryDetails.innerHTML = `
        <p><strong>Full Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Contact:</strong> ${contact}</p>
        <p><strong>Flowers:</strong> ${selectedFlowers.join(", ")}</p>
        <p><strong>Arrangement:</strong> ${arrangementName}</p>
        <p><strong>Quantity:</strong> ${quantity}</p>
        <p><strong>Claiming Date:</strong> ${formattedDate}</p>
    `;

    // Display total price
    document.getElementById('totalPrice').textContent =
        "₱" + total.toLocaleString("en-PH");

    // Show reservation popup only after successful submission
    document.getElementById('summaryPopup').style.display = "flex";

});

// Close reservation popup
function closePopup() {
    document.getElementById('summaryPopup').style.display = "none";
}
