
function completeOrder(order) {
  try {
    if (!order.paymentConfirmed) {
      throw new Error("Registration not confirmed.");
    }
    console.log("Registration completed:", order.orderId);
  } catch (error) {
    console.error("Error completing registration:", error.message);
  } finally {
    order.recordUpdated = true;
    console.log(`Order ${order.orderId} record updated. Status Confirm.`);
  }
}

completeOrder({ orderId: 101, registrationConfirmed: false });
completeOrder({ orderId: 102, registrationConfirmed: true });
