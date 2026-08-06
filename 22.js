const increaseticketAmounts = function (orders, percentage) {
  return orders.map(order => ({
    ...order,
    ticketAmount: order.ticketAmount + (order.ticketAmount * percentage) / 100
  }));
};

const orders = [
  { orderId: 1, ticketAmount: 500 },
  { orderId: 2, ticketAmount: 800 }
];

console.log(increaseticketAmounts(orders, 10));
