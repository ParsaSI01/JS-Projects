const orderForm = document.getElementById('orderForm');
const orderList = document.getElementById('orderList');
const nameInput = document.getElementById('nameInput');
const drinkSelect = document.getElementById('drinkSelect');
const errorMessage = document.getElementById('errorMessage');

const themeButton = document.getElementById('themeButton');
const clearButton = document.getElementById('clearButton');

orderForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const drink = drinkSelect.value;

    if (!name || !drink) {
        errorMessage.textContent = 'Please enter your name and select a drink.';
        return;
    }

    const emptyMessage = orderList.querySelector('.empty');

    if (emptyMessage) {
        emptyMessage.remove();
    }

    const order = document.createElement('li');
    order.textContent = `${name} - ${drink}`;

    orderList.appendChild(order);

    orderForm.reset();
    errorMessage.textContent = '';
});

themeButton.addEventListener('click', function () {
    document.body.classList.toggle('dark');
});

clearButton.addEventListener('click', function () {
    orderList.innerHTML = '<li class="empty">No orders yet.</li>';
});
