"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    printInfo() {
        console.log(`ID : ${this.id} , Title : ${this.title} , Author : ${this.author} `);
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    showBook() {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách");
        }
        else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach(b => b.printInfo());
        }
    }
}
let book1 = new Book(1, "Clean Code", "Robert C. Martin");
let book2 = new Book(2, "The Pragmatic Programmer", "Andrew Hunt");
let book3 = new Book(3, "Design Patterns", "Erich Gamma");
let book4 = new Book(4, "Refactoring", "Martin Fowler");
let book5 = new Book(5, "You Don’t Know JS", "Kyle Simpson");
let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.showBook();
//# sourceMappingURL=bai6.js.map