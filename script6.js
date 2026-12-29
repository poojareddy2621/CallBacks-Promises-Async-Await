function checkPrerequisites(callback) {
    console.log("Checking prerequisites...");
    setTimeout(() => {
        let eligible = true;
        if (eligible) {
            console.log("Prerequisites satisfied");
            callback(null);
        } else {
            callback("Prerequisites not satisfied");
        }
    }, 1000);
}
function checkSeats(callback) {
    console.log("Checking available seats...");
    setTimeout(() => {
        let seatsAvailable = true;
        if (seatsAvailable) {
            console.log("Seats are available");
            callback(null);
        } else {
            callback("No seats available");
        }
    }, 1000);
}
function reserveSeat(callback) {
    console.log("Reserving seat...");
    setTimeout(() => {
        console.log("Seat reserved successfully");
        callback(null);
    }, 1000);
}
function addToRoster(callback) {
    console.log("Adding student to course roster...");
    setTimeout(() => {
        console.log("Student added to roster");
        callback(null);
    }, 1000);
}
function sendEmail(callback) {
    console.log("Sending confirmation email...");
    setTimeout(() => {
        console.log("Confirmation email sent");
        callback();
    }, 1000);
}
checkPrerequisites(function(error) {
    if (error) {
        console.log(error);
    } else {
        checkSeats(function(error) {
            if (error) {
                console.log(error);
            } else {
                reserveSeat(function(error) {
                    if (error) {
                        console.log(error);
                    } else {
                        addToRoster(function(error) {
                            if (error) {
                                console.log(error);
                            } else {
                                sendEmail(function() {
                                    console.log("Course enrolment completed successfully!");
                                });
                            }
                        });
                    }
                });
            }
        });
    }
});