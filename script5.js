function authenticateUser(callback) {
    console.log("Authenticating user...");
    setTimeout(() => {
        console.log("User authenticated successfully");
        callback();
    }, 1000);
}
function verifyPayment(callback) {
    console.log("Verifying payment method...");
    setTimeout(() => {
        console.log("Payment method verified");
        callback();
    }, 1000);
}
function processPayment(callback) {
    console.log("Processing payment...");
    setTimeout(() => {
        console.log("Payment processed successfully");
        callback();
    }, 1000);
}
function updateBalance(callback) {
    console.log("Updating account balance...");
    setTimeout(() => {
        console.log("Account balance updated");
        callback();
    }, 1000);
}
function sendEmail(callback) {
    console.log("Sending email notification...");
    setTimeout(() => {
        console.log("Email sent successfully");
        callback();
    }, 1000);
}
authenticateUser(function() {
    verifyPayment(function() {
        processPayment(function() {
            updateBalance(function() {
                sendEmail(function() {
                    console.log("Payment process completed!");
                });
            });
        });
    });
});