class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    getId(): number {
        return this.id;
    }

    getTitle(): string {
        return this.title;
    }

    updateInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }

    printInfo(): void {
        console.log(`ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`);
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    showBook(): void {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách");
        } else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach(b => b.printInfo());
        }
    }

    updateBookById(id: number, newTitle: string, newAuthor: string): void {
        let found = this.books.find(b => b.getId() === id);
        if (found) {
            found.updateInfo(newTitle, newAuthor);
            console.log(`Đã cập nhật thông tin sách ID ${id}`);
        } else {
            console.log(`Không tìm thấy sách với ID ${id}`);
        }
    }

    searchBookByTitle(keyword: string): void {
        let foundBooks = this.books.filter(b =>
            b.getTitle().toLowerCase().includes(keyword.toLowerCase())
        );

        if (foundBooks.length > 0) {
            console.log(`Kết quả tìm kiếm với từ khóa "${keyword}":`);
            foundBooks.forEach(b => b.printInfo());
        } else {
            console.log(`Không tìm thấy sách nào với từ khóa "${keyword}"`);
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

library.updateBookById(3, "Design Patterns (Updated)", "Erich Gamma & GoF");
library.showBook();

library.searchBookByTitle("code");
library.searchBookByTitle("design");
library.searchBookByTitle("java");
