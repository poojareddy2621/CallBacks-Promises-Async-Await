function registerStudent(callback) {
    console.log("Registering new student...");
    setTimeout(() => {
        console.log("Student registered successfully");
        callback();
    }, 1000);
}
function assignClassAndTutor(callback) {
    console.log("Assigning class and tutor...");
    setTimeout(() => {
        console.log("Class and tutor assigned successfully");
        callback();
    }, 1000);
}
function addToSchedule(callback) {
    console.log("Adding student to class schedule...");
    setTimeout(() => {
        console.log("Student added to class schedule");
        callback();
    }, 1000);
}
function trackGradesAndAttendance(callback) {
    console.log("Tracking grades and attendance...");
    setTimeout(() => {
        console.log("Grades and attendance tracked successfully");
        callback();
    }, 1000);
}
function generateReportCard(callback) {
    console.log("Generating report card...");
    setTimeout(() => {
        console.log("Report card generated successfully");
        callback();
    }, 1000);
}
function sendReportCard() {
    console.log("Sending report card...");
    setTimeout(() => {
        console.log("Report card sent successfully");
    }, 1000);
}
registerStudent(function() {
    assignClassAndTutor(function() {
        addToSchedule(function() {
            trackGradesAndAttendance(function() {
                generateReportCard(function() {
                    sendReportCard();
                });
            });
        });
    });
});