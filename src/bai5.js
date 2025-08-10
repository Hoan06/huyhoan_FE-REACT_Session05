"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    get getWidth() {
        return this.width;
    }
    set setWidth(newWidth) {
        this.width = newWidth;
    }
    get getHeight() {
        return this.height;
    }
    set setHeight(newHeight) {
        this.height = newHeight;
    }
    acreage() {
        return this.width * this.height;
    }
    perimeter() {
        return 2 * (this.width + this.height);
    }
}
let rect = new Rectangle(10, 20);
console.log("Chiều rộng : ", rect.getWidth);
console.log("Chiều cao : ", rect.getHeight);
console.log("Diện tích : ", rect.acreage());
console.log("Chu vi : ", rect.perimeter());
rect.setWidth = 30;
rect.setHeight = 50;
console.log("Diện tích sau cập nhật : ", rect.acreage());
console.log("Chu vi sau cập nhật : ", rect.perimeter());
//# sourceMappingURL=bai5.js.map