var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.getWidth = function () {
        return this.width;
    };
    Rectangle.prototype.setWidth = function (width) {
        if (width > 0) {
            this.width = width;
        }
        else {
            console.log("Chiều rộng phải lớn hơn 0");
        }
    };
    Rectangle.prototype.getHeight = function () {
        return this.height;
    };
    Rectangle.prototype.setHeight = function (height) {
        if (height > 0) {
            this.height = height;
        }
        else {
            console.log("Chiều cao phải lớn hơn 0");
        }
    };
    Rectangle.prototype.countArea = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.countPerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var rect = new Rectangle(5, 10);
console.log("Chi\u1EC1u d\u00E0i: ".concat(rect.getHeight()));
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chu vi: ".concat(rect.countPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.countArea()));
rect.setWidth(9);
rect.setHeight(18);
console.log("\nSau khi cập nhật:");
console.log("Chi\u1EC1u d\u00E0i: ".concat(rect.getHeight()));
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chu vi: ".concat(rect.countPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.countArea()));
