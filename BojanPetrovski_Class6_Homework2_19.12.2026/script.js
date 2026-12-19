let book = {
    title: prompt("Enter the book title:"),
    author: prompt("Enter the author:"),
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