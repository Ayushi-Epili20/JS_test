
function placeRegistration(book) {
  try {
    if (!book.Address) {
      throw new Error("address is missing.");
    }
    console.log("Registered successfully:", book);
  } catch (error) {
    console.error("registration failed:", error.message);
  }
}

placeRegistration({ bookId: 1, customerName: "Alice" }); 
placeRegistration({ bookId: 2, customerName: "Bob", Address: "borivali" });
