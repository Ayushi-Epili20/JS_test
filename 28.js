function getEventdetails(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (orderId) {
        resolve({ orderId, amount: 950, Event: ["Dance"], status: "Paid" });
      } else {
        reject("Invalid order ID.");
      }
    }, 1000);
  });
}

async function displayEventdeatils(orderId) {
  try {
    console.log("Fetching details...");
    const invoice = await getEventdetails(orderId);
    console.log("Eventdetails", details);
  } catch (error) {
    console.error("Error fetching details:", error);
  }
}

displayEventdeatils(101);
