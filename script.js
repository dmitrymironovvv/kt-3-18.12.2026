
// Задание 1. Класс Book
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    getInfo() {
        return `${this.title} — ${this.author}`;
    }

    changeTitle(newTitle) {
        this.title = newTitle;
    }
}

// Задание 2. Класс EBook
class EBook extends Book {
    constructor(title, author, format) {
        super(title, author);
        this.format = format;
    }

    getFileName() {
        return `${this.title}.${this.format}`;
    }
}

module.exports = { Book, EBook };
