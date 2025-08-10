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

    getInfo(): string {
        return `ID: ${this.id}, Tác phẩm: ${this.title}, Tác giả: ${this.author}`;
    }

    updateInfo(newTitle: string, newAuthor: string): void {
        this.title = newTitle;
        this.author = newAuthor;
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
        this.books.forEach(book => {
            console.log(book.getInfo());
        });
    }

    updateBook(id: number, newTitle: string, newAuthor: string): boolean {
        for (const book of this.books) {
            if (book.getId() === id) {
                book.updateInfo(newTitle, newAuthor);
                return true;
            }
        }
        return false;
    }
}

const book1 = new Book(1, "Tây Tiến", "Quang Dũng");
const book2 = new Book(2, "Đất Nước", "Nguyễn Khoa Điềm");
const book3 = new Book(3, "Lão Hạc", "Nam Cao");
const book4 = new Book(4, "Sông Đà", "Nguyễn Tuân");
const book5 = new Book(5, "Sóng", "Xuân Quỳnh");

const library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

console.log("Danh sách trước khi sửa:");
library.listBooks();

if (library.updateBook(3, "Vợ Nhặt", "Kim Lân")) {
    console.log("\nSửa thành công!");
} else {
    console.log("\nKhông tồn tại!");
}

console.log("\nDanh sách sau khi sửa:");
library.listBooks();