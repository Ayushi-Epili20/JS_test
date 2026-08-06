const customer = { name: "Alice", email: "alice@example.com", age: 28 };
const { name, email } = customer;
console.log(name, email); 
const order = {
  orderId: 1,
  eventName: { eventName: "Lalala", location: "Mumbai" }
};
const { eventName: { eventNameName, location } } = order;
console.log(eventName, location); 

const customerNames = ["Alice", "Bob", "Charlie"];
const [first, second, ...rest] = customerNames;
console.log(first, second, rest); 

