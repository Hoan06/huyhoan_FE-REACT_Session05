
class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number,height: number){
        this.width = width;
        this.height = height;
    }

    get getWidth(): number{
        return this.width;
    }
    set setWidth(newWidth: number){
        this.width = newWidth;
    }

    get getHeight(): number{
        return this.height;
    }
    set setHeight(newHeight: number){
        this.height = newHeight;
    }

    acreage(): number{
        return this.width*this.height;
    }
    perimeter(): number{
        return 2*(this.width+this.height);
    }
}

let rect = new Rectangle(10,20);
console.log("Chiều rộng : ",rect.getWidth);
console.log("Chiều cao : ",rect.getHeight);
console.log("Diện tích : ",rect.acreage());
console.log("Chu vi : ",rect.perimeter());

rect.setWidth = 30;
rect.setHeight = 50;

console.log("Diện tích sau cập nhật : ",rect.acreage());
console.log("Chu vi sau cập nhật : ",rect.perimeter());

