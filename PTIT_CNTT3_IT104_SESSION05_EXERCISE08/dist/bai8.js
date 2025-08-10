var Book = /** @class */ (function () {
    function Book(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    Book.prototype.getId = function () {
        return this.id;
    };
    Book.prototype.getInfo = function () {
        return "ID: ".concat(this.id, ", T\u00E1c ph\u1EA9m: ").concat(this.title, ", T\u00E1c gi\u1EA3: ").concat(this.author);
    };
    Book.prototype.updateInfo = function (newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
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
        this.books.forEach(function (book) {
            console.log(book.getInfo());
        });
    };
    Library.prototype.searchBook = function (keyword) {
        var foundBooks = this.books.filter(function (book) {
            return book.getInfo().toLowerCase().includes(keyword.toLowerCase());
        });
        if (foundBooks.length > 0) {
            console.log("K\u1EBFt qu\u1EA3 t\u00ECm ki\u1EBFm v\u1EDBi t\u1EEB kh\u00F3a \"".concat(keyword, "\":"));
            foundBooks.forEach(function (book) { return console.log(book.getInfo()); });
        }
        else {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u00E1ch v\u1EDBi t\u1EEB kh\u00F3a \"".concat(keyword, "\"."));
        }
    };
    return Library;
}());
var book1 = new Book(1, "Tây Tiến", "Quang Dũng");
var book2 = new Book(2, "Đất Nước", "Nguyễn Khoa Điềm");
var book3 = new Book(3, "Lão Hạc", "Nam Cao");
var book4 = new Book(4, "Sông Đà", "Nguyễn Tuân");
var book5 = new Book(5, "Sóng", "Xuân Quỳnh");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.listBooks();
library.searchBook("Len");
library.searchBook("Sóng");
