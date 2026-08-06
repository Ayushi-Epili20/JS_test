function checkregistrationStatus(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isDelivered = Math.random() > 0.5;
      if (isDelivered) {
        resolve('Order ${orderId} has been registered.');
      } else {
        reject('Order ${orderId} not registered.');
      }
    }, 1500);
  });
}

checkregistrationStatus(101)
  .then(message => console.log(message))
  .catch(message => console.log(message));
  