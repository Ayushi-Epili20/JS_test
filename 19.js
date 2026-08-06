class InvalidEventException extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidEventException";
  }
}

function validateOrder(order) {
  if (!order.orderAmount || order.orderAmount <= 0) {
    throw new InvalidEventException("Order amount must be greater than zero.");
  }
  console.log("Order is valid:", order);
}

try {
  validateOrder({ orderId: 1, orderAmount: -50 });
} catch (error) {
  if (error instanceof InvalidEventException) {
    console.error(`${error.name}: ${error.message}`);
  } else {
    console.error("Unexpected error:", error.message);
  }
}

