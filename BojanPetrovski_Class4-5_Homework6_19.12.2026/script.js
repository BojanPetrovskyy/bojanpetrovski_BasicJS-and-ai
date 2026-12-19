function fullNames (firstName, lastName) {
    let full = [];

    if (firstName.length !== lastName.length){
        return "Error: both arrays must have same amount of names."
    }

    for (let i = 0; i < firstName.length; i++) {
        full.push(`${i + 1}. ${firstName[i]} ${lastName[i]}`);
    }
    return full;
}

let arrFirstNames = ["Travis", "Peter", "Barbara", "Jocko", "Shawn"];
let arrLastNames = ["Barker", "Parker", "Streisand", "Willink", "Ryan"]

console.log(fullNames(arrFirstNames, arrLastNames));