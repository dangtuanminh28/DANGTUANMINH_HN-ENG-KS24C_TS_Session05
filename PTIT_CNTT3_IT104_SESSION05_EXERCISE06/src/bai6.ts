class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    getInfo(): string {
        return `Tác phẩm: ${this.title}, Tác giả: ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    listBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện hiện đang trống.");
            return;
        }
        console.log("Danh sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${book.getInfo()}`);
        });
    }
}

const book1 = new Book("Tây Tiến", "Quang Dũng");
const book2 = new Book("Đất Nước", "Nguyễn Khoa Điềm");
const book3 = new Book("Lão Hạc", "Nam Cao");
const book4 = new Book("Sông Đà", "Nguyễn Tuân");
const book5 = new Book("Sóng", "Xuân Quỳnh");

const library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

library.listBooks();