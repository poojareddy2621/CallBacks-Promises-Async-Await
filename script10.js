function fetchData(delay, timeout) {
    return new Promise((resolve, reject) => {
        let timer = setTimeout(() => {
            reject("Error: Request timed out!");
        }, timeout);
        setTimeout(() => {
            clearTimeout(timer);
            resolve("Data fetched successfully!");
        }, delay);
    });
}
fetchData(5000, 3000)
.then(result => {
    console.log(result);
})
.catch(error => {
    console.log(error);
});