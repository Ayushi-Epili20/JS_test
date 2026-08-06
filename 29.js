function calculateDeliveryCharge(price, ratePerticket = 10) {
  return price * ratePerticket;
}

console.log(calculateDeliveryCharge(5));       
console.log(calculateDeliveryCharge(5, 15));