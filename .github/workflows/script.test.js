
const { Book, EBook } = require('./scripts');

const test = require('node:test');
const assert = require('node:assert');

// Тесты класса Book
test('Book: создаёт книгу с названием и автором', () => {
    const book = new Book('Война и мир', 'Лев Толстой');

    assert.strictEqual(book.title, 'Война и мир');
    assert.strictEqual(book.author, 'Лев Толстой');
});

test('Book: возвращает информацию о книге', () => {
    const book = new Book('Война и мир', 'Лев Толстой');

    assert.strictEqual(
        book.getInfo(),
        'Война и мир — Лев Толстой'
    );
});

test('Book: изменяет название книги', () => {
    const book = new Book('Война и мир', 'Лев Толстой');

    book.changeTitle('Анна Каренина');

    assert.strictEqual(book.title, 'Анна Каренина');
});

// Тесты класса EBook
test('EBook: создаёт электронную книгу', () => {
    const ebook = new EBook('Гарри Поттер', 'Джоан Роулинг', 'pdf');

    assert.strictEqual(ebook.title, 'Гарри Поттер');
    assert.strictEqual(ebook.author, 'Джоан Роулинг');
    assert.strictEqual(ebook.format, 'pdf');
});

test('EBook: возвращает имя файла', () => {
    const ebook = new EBook('Гарри Поттер', 'Джоан Роулинг', 'pdf');

    assert.strictEqual(ebook.getFileName(), 'Гарри Поттер.pdf');
});

test('EBook: наследует методы класса Book', () => {
    const ebook = new EBook('Гарри Поттер', 'Джоан Роулинг', 'pdf');

    ebook.changeTitle('Гарри Поттер 2');

    assert.strictEqual(
        ebook.getInfo(),
        'Гарри Поттер 2 — Джоан Роулинг'
    );
});
