//create array for numbers and make use of push,pop,shift,unshift,splice,slice,concat,join,reverse,sort functions
var arr = [1, 2, 3, 4, 5];
console.log("original array:", arr);
arr.push(6);// add an element
console.log("after push:", arr);

console.log("after pop:", arr.pop(), arr);
arr.unshift(100);// add an element at start
console.log("after unshift:", arr);

console.log("after shift:", arr.shift(), arr);
console.log("after splice:", arr.splice(2, 2, 10), arr);
//console.log("after splice:", arr.splice(2, 2), arr);


console.log("after slice:", arr.slice(1, 3), arr);
var arr2 = [7, 8, 9];
