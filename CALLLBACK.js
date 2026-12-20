
// 1. Process Array
function processArray(arr, callback) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let value = callback(arr[i]);
        if (value !== undefined) {
            result.push(value);
        }
    }
    return result;
}

// 2. Square Array Elements
function square(arr) {
    return arr ** 2;
}

console.log(processArray([1, 2, 3, 4, 5], square));


// 3. Get Even Numbers
function onlyEven(num) {
    if (num % 2 === 0) {
        return num;
    }
}

console.log(processArray([1, 2, 3, 4, 5], onlyEven));

// 4. Process String
function processString(str, callback) {
    return callback(str);
}


// 5. Uppercase String
function upper(str) {
    let new_str = "";

    for (let i = 0; i < str.length; i++) {
        new_str += str[i].toUpperCase();
    }
    return new_str;
}

console.log(processString("hello", upper));


// 6. Count Words
function count_words(str) {
    return str.trim() === "" ? 0 : str.trim().split(/\s+/).length;
}

console.log(processString("hello Sir", count_words));


// 7. Calculate
function calculate(a, b, callback) {
    return callback(a, b);
}


// 8. Arithmetic Operations
const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => y !== 0 ? x / y : "Cannot divide by zero";

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, subtract));
console.log(calculate(10, 5, multiply));
console.log(calculate(10, 5, divide));

// 9. Find Element
function findElement(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) {
            return arr[i];
        }
    }
    return undefined;
}

const greaterthan50 = findElement([20, 30, 650, 60, 560], (num) => num > 50);
console.log(greaterthan50);
