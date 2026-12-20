function promptInput (question) {
    let answer = prompt(question);

    while (answer === null || answer.trim() === "") {
        alert("Invalid input. Please try again.");
        answer = prompt(question);
    }

    return answer.trim();
}

let book = {
    title: promptInput("Enter the book title:"),
    author: promptInput("Enter the author:"),
    readingStatus: confirm("Have you read this book? (OK = yes, Cancel = no)"),
    getInfo: function () {
        if (this.readingStatus) {
            return `Already read "${this.title}" by ${this.author}.`;
        } else {
            return `You still need to read "${this.title}" by ${this.author}.`;
        }
    }
}

console.log(book.getInfo());
alert(book.getInfo());