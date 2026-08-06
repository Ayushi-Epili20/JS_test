
function filterPremiumEvents(orders, threshold) {
  return orders.filter(order => order.orderAmount > threshold);
}

const orders = [
  { orderId: 1, orderAmount: 300 },
  { orderId: 2, orderAmount: 1200 },
  { orderId: 3, orderAmount: 900 }
];

console.log(filterPremiumEvents(orders, 500));