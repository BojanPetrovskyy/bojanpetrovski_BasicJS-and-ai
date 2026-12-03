let inputValue = prompt("Please enter the year you were born:");
let parsedNumber = parseInt(inputValue);
let zodiacSignResult = (parsedNumber - 4) % 12;


if (inputValue === null) {
    //console.log(inputValue);
    console.log("Please refresh the page and input a valid number!");
} else if(!inputValue) {
    console.log("You left the field empty. Please refresh the page and input numbers only.");
} else if (Number.isNaN(parsedNumber)) {
    console.log(`Your input "${inputValue}" is not valid.`);
    console.log("Only numbers are accepted. Please refresh the page and input a valid number!");
} else {
    console.log(`The year you were born is "${parsedNumber}".`);  
    if (zodiacSignResult === 0) {
        console.log(`Based on that, your Chinese Zodiac sign is "Rat".`)
    } else if (zodiacSignResult === 1) {
        console.log(`Based on that, your Chinese Zodiac sign is "Ox".`)
    } else if (zodiacSignResult === 2) {
        console.log(`Based on that, your Chinese Zodiac sign is "Tiger".`)
    } else if (zodiacSignResult === 3) {
        console.log(`Based on that, your Chinese Zodiac sign is "Rabbit".`)
    } else if (zodiacSignResult === 4) {
        console.log(`Based on that, your Chinese Zodiac sign is "Dragon".`)
    } else if (zodiacSignResult === 5) {
        console.log(`Based on that, your Chinese Zodiac sign is "Snake".`)
    } else if (zodiacSignResult === 6) {
        console.log(`Based on that, your Chinese Zodiac sign is "Horse".`)
    } else if (zodiacSignResult === 7) {
        console.log(`Based on that, your Chinese Zodiac sign is "Goat".`)
    } else if (zodiacSignResult === 8) {
        console.log(`Based on that, your Chinese Zodiac sign is "Monkey".`)
    } else if (zodiacSignResult === 9) {
        console.log(`Based on that, your Chinese Zodiac sign is "Rooster".`)
    } else if (zodiacSignResult === 10) {
        console.log(`Based on that, your Chinese Zodiac sign is "Dog".`)
    } else if (zodiacSignResult === 11) {
        console.log(`Based on that, your Chinese Zodiac sign is "Pig".`)
    }
}