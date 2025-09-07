
// normal function
function f1() {
    console.log("test function");
}

f1(); // function call





//function with parameter 
function f2(a, b) {
    console.log("a:", a);
    console.log("b:", b);
    console.log("sum:", a + b);
}

f2(10, 20); // function call with argument





// function with return type
function f3(x, y) {
    return x * y;
}
var result = f3(10, 20); // function call with argument
console.log("result:", result);






// function expression
var f4 = function (x, y) {
    return x / y;
}
var res = f4(10, 2); // function call
console.log("res:", res);



// arrow function
var f5 = (x, y) => x + y; // implicit return
var result = f5(10, 20); // function call     
console.log("result :", result);


// arrow function with block body
var f6 = (x, y) => {
    let sum = x + y;
    return sum; // explicit return
}
var res = f6(10, 20); // function call
console.log("res :", res);


//function with default parameter 
function f7(x, y = 5) { // y is default parameter
    return x * y;
}
console.log(f7(10, 2)); // 20
console.log(f7(10));   // 50 (y will take default value 5


//immediate invoked function expression (IIFE)  
(function (a, b) {
    console.log("IIFE:", a + b);
})(10, 20);// function call with argument

//IIFE with return type
var res = (function (a, b) {
    return a * b;
})(10, 20);// function call with argument
console.log("res:", res);