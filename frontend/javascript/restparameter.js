function sum(...numbers) {
    let total = 0;
    for (let n of numbers) {
        total += n;
    }
    return total;
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(1, 2, 3, 4, 5, 6, 7));

console.log('----');

const arr = [1, 2, 3];
const newArr = [arr, 4, 5];
console.log(newArr); // [1,2,3,4,5]
