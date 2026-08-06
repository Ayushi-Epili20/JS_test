
function processregistration(isRegistrationOpen) {
  checkEventAvailability(isRegistrationOpen);
  console.log(" is being processed...");
}

function placeregistration(isRegistrationOpen) {
  try {
    processregistration(isRegistrationOpen);
  } catch (error) {
    console.error("Could not register:", error.message);
  }
}

placeregistration(false); 