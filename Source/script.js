
const form = document.getElementById('reserveForm');

document.getElementById('summaryPopup').style.display = "none";

function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}





function getMinimumDate() {
    const today = new Date();

    today.setHours(0, 0, 0, 0);
    today.setDate(today.getDate() + 2);

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}





const dateInput = form.querySelector('input[name="date"]');

dateInput.min = getMinimumDate();





form.addEventListener('submit', function(event) {

    event.preventDefault();

    const name = form.fullname.value;
    const email = form.email.value;
    const contact = form.contact.value;
    const date = form.date.value;

   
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

    
    const minimumDate = getMinimumDate();

    if (date < minimumDate) {
        alert("Claiming date must be at least 2 days in advance.");
        return;
    }

    
    const arrangement = form.arrangement;

    const arrangementName =
        arrangement.options[arrangement.selectedIndex].text;

    const price = Number(arrangement.value);

    
    const total = price * quantity;

    
    const formattedDate = new Date(
        date + "T00:00:00"
    ).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    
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

    
    document.getElementById('totalPrice').textContent =
        "₱" + total.toLocaleString("en-PH");

    
    document.getElementById('summaryPopup').style.display = "flex";

});





function closePopup() {
    document.getElementById('summaryPopup').style.display = "none";
}