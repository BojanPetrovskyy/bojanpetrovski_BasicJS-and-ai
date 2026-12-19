function allStrings (words) {
    let result = "";

    for (let i = 0; i < words.length; i++){
        if (i > 0 && i !== words.length - 1) {
            result += " ";
        }
        result += words[i];
    }
    return result;
}

console.log(allStrings(["Hello", "from", "Avenga", "Academy", "student", "Bojan", "Petrovski", "."]));