function greet(name,callback){
    let message="Hello, " +name + "!";
    callback(message);
}
function display(message){
    console.log(message);
}
greet("Pooja",display);