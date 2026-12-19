function validateNumber(num) {
    if (typeof num === "number" && !isNaN(num)){
        return true;
    } else {
    return false;
    }
}

function arrNumbers(numbers){
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (!validateNumber(numbers[i])) {
            return "Error: all items must be valid numbers."
        }
            sum += numbers[i];
    }

    return `The sum of the numbers is ${sum}`;
}

console.log(arrNumbers([3, 8, "a", 1, 5]));
console.log(arrNumbers([5, 12, 43, 8, 2]));