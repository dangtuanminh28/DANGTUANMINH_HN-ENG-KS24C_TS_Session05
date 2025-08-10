var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getInfo = function () {
        return "T\u00E1c ph\u1EA9m: ".concat(this.title, ", T\u00E1c gi\u1EA3: ").concat(this.author);
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.listBooks = function () {
        if (this.books.length === 0) {
            console.log("Thư viện hiện đang trống.");
            return;
        }
        console.log("Danh sách trong thư viện:");
        this.books.forEach(function (book, index) {
            console.log("".concat(book.getInfo()));
        });
    };
    return Library;
}());
var book1 = new Book("Tây Tiến", "Quang Dũng");
var book2 = new Book("Đất Nước", "Nguyễn Khoa Điềm");
var book3 = new Book("Lão Hạc", "Nam Cao");
var book4 = new Book("Sông Đà", "Nguyễn Tuân");
var book5 = new Book("Sóng", "Xuân Quỳnh");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.listBooks();
