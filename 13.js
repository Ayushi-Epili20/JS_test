function saveCustomerData(customer) {
  let customers = JSON.parse(localStorage.getItem('customers')) || [];
  customers.push(customer);
  localStorage.setItem('customers', JSON.stringify(customers));
  console.log("Saved customer:", customer);
}

function getCustomers() {
  const customers = JSON.parse(localStorage.getItem('customers')) || [];
  console.log(customers);
  return customers;
}