let choiceRaw = prompt("Enter 1 to convert Human to Dog years OR enter 2 to convert Dog to Human years!");
let choice = Number(choiceRaw);
let humanToDogConvert;
let dogToHumanConvert;

function humanToDogYears(years) {
    humanToDogConvert = years * 7;
    return humanToDogConvert;
}

function dogToHumanYears(years) {
    dogToHumanConvert = years / 7;
    return dogToHumanConvert;
}

function yearWord(number) {
    if (number === 1) {
        return "year";
    } else {
        return "years";
    }
}

function monthWord(number) {
    if (number === 1) {
        return "month";
    } else {
        return "months";
    }
}

// from total years we pull up total months, from total months we pull up how many years we have and we calculate the remaining months so we return year/years and/or month/months
function formatYearsAndMonths(totalYears) {
    let totalMonths = Math.round(totalYears * 12); // convert input years to months (months in total)
    let years = Math.floor(totalMonths / 12); // how many full years do we have in (months in total)
    let months = totalMonths % 12; // how many months are left when we pull out years from (months in total)

    if (years === 0) {
        return `${months} ${monthWord(months)}`;
    } else if (months === 0) {
        return `${years} ${yearWord(years)}`;
    } else {
        return `${years} ${yearWord(years)} and ${months} ${monthWord(months)}`;
    }
}



if (choiceRaw === null || choiceRaw.trim() === "") {  
    alert("Please do not leave the field empty. Refresh the page and type 1 OR 2.");
    console.log("Please do not leave the field empty. Refresh the page and type 1 OR 2.");
} else if (isNaN(choice) || (choice !== 1 && choice !== 2)) {
    alert("Please refresh the page and type 1 OR 2.");
    console.log("Please refresh the page and type 1 OR 2.");
} else {
    let convertType;
    if (choice === 1){
        convertType = "Human to Dog";
    } else {
        convertType = "Dog to Human";
    }

    let convertRaw = prompt(`You are converting ${convertType} years. Enter the age you want to convert:`);
    let convert = Number(convertRaw);

    if (convertRaw === null || convertRaw.trim() === ""){
        alert("Please do not leave the field empty. Refresh and insert age.");
        console.log("Please do not leave the field empty. Refresh and insert age.");        
    } else if (isNaN(convert) || convert < 0) {
        alert("Please refresh and input a positive number.");
        console.log("Please refresh and input a positive number.");        
    } else if (choice === 1) {
        humanToDogYears(convert);
        let dogResult = Math.round(humanToDogConvert);
        console.log(`${convert} human ${yearWord(convert)} = ${dogResult} dog ${yearWord(dogResult)}.`);        
    } else {
        dogToHumanYears(convert);
        console.log(`${convert} dog ${yearWord(convert)} = ${formatYearsAndMonths(dogToHumanConvert)} in human time.`);
    }

}