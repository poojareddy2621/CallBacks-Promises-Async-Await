let promise1 = new Promise((resolve, reject) => {
    resolve(5);
});
let promise2 = new Promise((resolve, reject) => {
    resolve(10);
});
let promise3 = new Promise((resolve, reject) => {
    resolve(15);
});
promise1.then((result1) => {
    console.log("First value:", result1);
    return promise2;
}).then((result2) => {
    console.log("Second value:", result2);
    return promise3.then((result3) => {
        console.log("Third value:", result3);
        return result2 + result3;
    });
}).then((sum) => {
    console.log("Total Sum:", sum + 5);
}).catch((error) => {
    console.log("Error:", error);
});