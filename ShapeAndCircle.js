"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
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
const circle = new Circle(5);
console.log("Circle Area: " + circle.calculateArea());
//# sourceMappingURL=ShapeAndCircle.js.map