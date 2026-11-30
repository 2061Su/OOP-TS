"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    length;
    width;
    constructor(length, width) {
        this.length = length;
        this.width = width;
    }
    calculateArea() {
        return this.length * this.width;
    }
}
const rectangle = new Rectangle(10, 5);
console.log("Area: " + rectangle.calculateArea());
//# sourceMappingURL=ShapeInterface.js.map