let a = 1;

console.log(`value is ${a > 5} `)
console.log(`value of a is ${a}`);
console.log("value of a is ", a);

console.log("----")

function greet(name = "Guest") {
    return `Hello, ${name}`;
}
console.log(greet()); // Hello, Guest
console.log(greet('anil'))

