function placeOrder(customerName, restaurantName, orderItems) {
    return new Promise((resolve) => {
        console.log("Placing order...");
        setTimeout(() => {
            console.log("Order placed successfully");
            resolve({ customerName, restaurantName, orderItems });
        }, 2000);
    });
}
function validateOrder(order) {
    return new Promise((resolve, reject) => {
        console.log("Validating order...");
        if (order.orderItems.length === 0) {
            reject("Error: No items ordered");
        } else if (order.restaurantName !== "OpenKitchen") {
            reject("Error: Restaurant is closed");
        } else {
            console.log("Order validated");
            resolve(order);
        }
    });
}
function prepareFood(order) {
    return new Promise((resolve) => {
        console.log("Food is being prepared...");
        setTimeout(() => {
            console.log("Food prepared");
            resolve(order);
        }, 3000);
    });
}
function assignDeliveryPartner(order) {
    return new Promise((resolve) => {
        console.log("Assigning delivery partner...");
        setTimeout(() => {
            let partnerId = "DP" + Math.floor(100 + Math.random() * 900);
            console.log("Delivery partner assigned:", partnerId);
            order.partnerId = partnerId;
            resolve(order);
        }, 1000);
    });
}
function deliverOrder(order) {
    return new Promise((resolve) => {
        console.log("Out for delivery...");
        setTimeout(() => {
            console.log("Order delivered successfully to", order.customerName);
            resolve("Delivery completed");
        }, 2000);
    });
}
async function processOrder() {
    try {
        let order = await placeOrder("Suhail", "OpenKitchen", ["Pizza", "Burger"]);
        order = await validateOrder(order);
        order = await prepareFood(order);
        order = await assignDeliveryPartner(order);
        let result = await deliverOrder(order);
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
processOrder();