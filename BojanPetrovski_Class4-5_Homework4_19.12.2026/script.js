let outputNumbers = "";

for (let i = 1; i <= 20; i++) {
    let isEven = i % 2 === 0;
    if (isEven){
        outputNumbers += i + "\n";
    } else {
        outputNumbers += i + " ";
    }
}

console.log(outputNumbers);