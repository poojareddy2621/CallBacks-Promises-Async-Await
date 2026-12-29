function delayedMessage(message,delay,callback){
    setTimeout(function(){
        console.log(message);
        callback();
    },delay);
}
function completed(){
    console.log("Message printed successfully!");
}
delayedMessage("Hello, Welcome!",3000,completed);