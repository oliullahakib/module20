function countRepetaion(array, find) {
    let count = 0;
    for (const element of array) {
        if (element === find) {
            count++
        }
    }
    return count
}
let numbers = [5, 6, 11, 12, 98, 5];
console.log(countRepetaion(numbers, 25));
