function validateNumber(num) {

    return typeof num === "number" && !isNaN(num) && num > 0;

}

function maxMinNumSum(numbers) {

    let max = null;
    let min = null;

    for (let i = 0; i < numbers.length; i ++) {
        if (!validateNumber(numbers[i])) {
            continue;
        }
        if (max === null || numbers[i] > max) {
            max = numbers[i];
        }
        if (min === null || numbers[i] < min) {
            min = numbers[i];
        }
    }

    if (max === null) {
        return "Error: the array has no valid positive numbers.";
    }

    return `Max = ${max}, Min = ${min}, Sum = ${max + min}`;
}

console.log(maxMinNumSum([1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 10]));
console.log(maxMinNumSum([36, 42, 84, 125, 243, 11]));
console.log(maxMinNumSum(["Dog", 3, "sleep", 42, 112, 85, 11, null, false, 56, "string"]))
console.log(maxMinNumSum([-10, -1, -35, 1, 2, "word", true, null,]));
console.log(maxMinNumSum([-10, -2, -5, -245]));