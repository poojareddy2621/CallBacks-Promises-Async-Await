function fetchDataWithCallback(success, callback) {
    setTimeout(function() {
        if (success) {
            callback(null, "Data fetched successfully!");
        } else {
            callback("Error: Unable to fetch data", null);
        }
    }, 2000);
}
fetchDataWithCallback(true, function(error, result) {
    if (error) {
        console.log(error);
    } else {
        console.log(result);
    }
});
fetchDataWithCallback(false, function(error, result) {
    if (error) {
        console.log(error);
    } else {
        console.log(result);
    }
});