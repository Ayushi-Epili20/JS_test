function findMostPopularEvent(orders) {
  const countMap = {};

  orders.forEach(order => {
    countMap[order.customerName] = (countMap[order.customerName] || 0) + 1;
  });

  let mostFrequent = null;
  let maxCount = 0;

  for (const customer in countMap) {
    if (countMap[customer] > maxCount) {
      maxCount = countMap[customer];
      mostFrequent = customer;
    }
  }

  return { customer: mostFrequent, orderCount: maxCount };
}

const orders = [
  { customerName: "Alice" },
  { customerName: "Bob" },
  { customerName: "Alice" },
  { customerName: "Alice" },
  { customerName: "Bob" }
];

console.log(findMostPopularEvent(orders));
