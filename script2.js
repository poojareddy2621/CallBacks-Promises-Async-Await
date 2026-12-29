function multiply(num,callback){
    let res=num*2;
    callback(res);
}
function subtract(num,callback){
    let res=num-3;
    callback(res);
}
function add(num,callback){
    let res=num+10;
    callback(res);
}
multiply(5,function(res1){
    subtract(res1,function(res2){
        add(res2,function(res3){
            console.log("Final Result:",res3);
        });
    });
});