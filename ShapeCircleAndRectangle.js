"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    calculateArea() {
        return 0;
    }
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
}
class Rectangle extends Shape {
    length;
    width;
    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }
    calculateArea() {
        return this.length * this.width;
    }
}
const circle = new Circle(5);
const rectangle = new Rectangle(10, 5);
console.log("Circle Area: " + circle.calculateArea());
console.log("Rectangle Area: " + rectangle.calculateArea());
//# sourceMappingURL=ShapeCircleAndRectangle.js.map