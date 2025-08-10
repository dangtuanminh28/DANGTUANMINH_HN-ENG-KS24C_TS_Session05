class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    getWidth(): number {
        return this.width;
    }

    setWidth(width: number): void {
        if (width > 0) {
            this.width = width;
        } else {
            console.log("Chiều rộng phải lớn hơn 0");
        }
    }

    getHeight(): number {
        return this.height;
    }

    setHeight(height: number): void {
        if (height > 0) {
            this.height = height;
        } else {
            console.log("Chiều cao phải lớn hơn 0");
        }
    }

    countArea(): number {
        return this.width * this.height;
    }

    countPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}
const rect = new Rectangle(5, 10);

console.log(`Chiều dài: ${rect.getHeight()}`);
console.log(`Chiều rộng: ${rect.getWidth()}`);
console.log(`Chu vi: ${rect.countPerimeter()}`);
console.log(`Diện tích: ${rect.countArea()}`);

rect.setWidth(9);
rect.setHeight(18);

console.log("\nSau khi cập nhật:");
console.log(`Chiều dài: ${rect.getHeight()}`);
console.log(`Chiều rộng: ${rect.getWidth()}`);
console.log(`Chu vi: ${rect.countPerimeter()}`);
console.log(`Diện tích: ${rect.countArea()}`);