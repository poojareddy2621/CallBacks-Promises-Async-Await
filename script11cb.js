function placeOrder(customerName, restaurantName, orderItems, callback) {
    console.log("Placing order...");
    setTimeout(() => {
        console.log("Order placed successfully");
        callback(null, { customerName, restaurantName, orderItems });
    }, 2000);
}
function validateOrder(order, callback) {
    console.log("Validating order...");
    if (order.orderItems.length === 0) {
        callback("Error: No items ordered", null);
    } else if (order.restaurantName !== "OpenKitchen") {
        callback("Error: Restaurant is closed", null);
    } else {
        console.log("Order validated");
        callback(null, order);
    }
}
function prepareFood(order, callback) {
    console.log("Food is being prepared...");
    setTimeout(() => {
        console.log("Food prepared");
        callback(null, order);
    }, 3000);
}
function assignDeliveryPartner(order, callback) {
    console.log("Assigning delivery partner...");
    setTimeout(() => {
        let partnerId = "DP" + Math.floor(100 + Math.random() * 900);
        console.log("Delivery partner assigned:", partnerId);
        order.partnerId = partnerId;
        callback(null, order);
    }, 1000);
}
function deliverOrder(order, callback) {
    console.log("Out for delivery...");
    setTimeout(() => {
        console.log("Order delivered successfully to", order.customerName);
        callback(null, "Delivery completed");
    }, 2000);
}
placeOrder("Suhail", "OpenKitchen", ["Pizza", "Burger"], function(error, order) {
    if (error) {
        console.log(error);
    } else {
        validateOrder(order, function(error, order) {
            if (error) {
                console.log(error);
            } else {
                prepareFood(order, function(error, order) {
                    if (error) {
                        console.log(error);
                    } else {
                        assignDeliveryPartner(order, function(error, order) {
                            if (error) {
                                console.log(error);
                            } else {
                                deliverOrder(order, function(error, result) {
                                    if (error) {
                                        console.log(error);
                                    } else {
                                        console.log(result);
                                    }
                                });
                            }
                        });
                    }
                });
            }
        });
    }
});