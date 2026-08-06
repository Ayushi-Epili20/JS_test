
const MAX_PAYMENT_LIMIT = 50000;

function validatePaymentAmount(amount) {
  if (amount > MAX_PAYMENT_LIMIT) {
    throw new Error(`Order amount ₹${amount} exceeds the allowed limit of ₹${MAX_PAYMENT_LIMIT}.`);
  }
  console.log(`Payment of ₹${amount} accepted.`);
}

try {
  validatePaymentAmount(75000);
} catch (error) {
  console.error("Payment Error:", error.message);
}
