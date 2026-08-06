function calculateTotalCost(...ticketPrices) {
  return ticketPrices.reduce((total, price) => total + price, 0);
}

console.log(calculateTotalCost(300, 150, 40));      
console.log(calculateTotalCost(200, 100, 50, 75, 25));

