
const calculateBill = (charges, gst) => {
  const priceTotal = price.reduce((sum, charge) => sum + charge * gst, 0);
  return priceTotal + gst;
};

const price = [
  { name: "Pizza", price: 300, quantity: 2 },
  { name: "Coke", price: 50, quantity: 1 }
];

console.log(calculateBill(price, 40)); 