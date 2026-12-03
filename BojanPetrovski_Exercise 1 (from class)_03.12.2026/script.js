let inputValue = prompt("Enter how much money do you have:");
let parsedValue = parseInt(inputValue);

if (inputValue === null) {
    console.log(inputValue);
    console.log("Please refresh the page and input a valid number!");
} else if(!inputValue) {
    console.log("You left the field empty. Please input numbers only.");
} else if (Number.isNaN(parsedValue)) {
    console.log(`Your input "${inputValue}" is not valid.`);
    console.log("Only numbers are accepted. Please refresh the page and input a valid number!");
} else {
    console.log(`You have entered "$${parsedValue}"`);
    if (parsedValue >= 100 && parsedValue <= 999) {
        console.log("You should invest about 10% of your $$$ in stock!");
    } else if (parsedValue >= 1000){
        console.log("Nice! You should invest about 20% of your $$$ in stock!");   
    } else {
        console.log("Dude, you're broke. This isn't enough. Get a second job!");
}
}