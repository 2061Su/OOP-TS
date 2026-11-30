"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    length = 0;
    width = 0;
    setDimensions(length, width) {
        this.length = length;
        this.width = width;
    }
    calculateArea() {
        return this.length * this.width;
    }
}
const rectangle = new Rectangle();
rectangle.setDimensions(10, 5);
console.log("Area: " + rectangle.calculateArea());
//# sourceMappingURL=RectangleClass.js.map