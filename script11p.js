function placeOrder(customerName, restaurantName, orderItems) {
    return new Promise((resolve, reject) => {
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
placeOrder("Suhail", "OpenKitchen", ["Pizza", "Burger"])
.then(order => validateOrder(order))
.then(order => prepareFood(order))
.then(order => assignDeliveryPartner(order))
.then(order => deliverOrder(order))
.then(result => console.log(result))
.catch(error => console.log(error));