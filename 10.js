function saveOrder(order) {
  let orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
}

function getSavedOrders() {
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  console.log(orders);
  return orders;
}

saveOrder({ orderId: 1, customerName: "Alice", orderAmount: 500 });
saveOrder({ orderId: 2, customerName: "Bob", orderAmount: 750 });
getSavedOrders();