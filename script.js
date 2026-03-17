const UNIT_PRICE = 1000;
const quantityInput = document.getElementById('quantity');
const totalPriceInput = document.getElementById('total-price');
const unitPriceDisplay = document.getElementById('unit-price');
const errorMessage = document.getElementById('error-message');

let couponAlertShown = false;

unitPriceDisplay.textContent = UNIT_PRICE;

function updateTotalPrice() {
  let quantity = Number(quantityInput.value);

  if (Number.isNaN(quantity)) {
    quantity = 0;
  }

  if (quantity < 0) {
    quantity = 0;
    quantityInput.value = 0;
    errorMessage.textContent = 'Quantity cannot be less than 0.';
  } else {
    errorMessage.textContent = '';
  }

  const totalPrice = UNIT_PRICE * quantity;
  totalPriceInput.value = `৳${totalPrice}`;

  if (totalPrice > 1000 && !couponAlertShown) {
    alert('Congratulations! You are now eligible for a gift coupon.');
    couponAlertShown = true;
  }

  if (totalPrice <= 1000) {
    couponAlertShown = false;
  }
}

quantityInput.addEventListener('input', updateTotalPrice);
updateTotalPrice();
