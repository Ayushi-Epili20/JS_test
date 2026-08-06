
const orders = [
  { orderId: 1, orderAmount: 500 },
  { orderId: 2, orderAmount: 1200 },
  { orderId: 3, orderAmount: 300 }
];

const ticketprices = 40;

const ticketprices = orders.map(order => ({
  ...order,
  totalAmount: order.orderAmount + ticketprices
}));
console.log(" With ticketPrices:", ticketprices);


const Premiumevents = ticketprices.filter(order => order.totalAmount > 500);
console.log("High-value orders:", Premiumevents);

const totalRevenue = ordersWithticketprices.reduce((sum, order) => sum + order.totalAmount, 0);
console.log("Total revenue:", totalRevenue);

