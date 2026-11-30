"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    display() {
        console.log("This is a shape.");
    }
}
class Circle extends Shape {
    display() {
        console.log("This is a circle.");
    }
}
class Square extends Shape {
    display() {
        console.log("This is a square.");
    }
}
const circle = new Circle();
const square = new Square();
circle.display();
square.display();
//# sourceMappingURL=ShapeCircleAndSquare.js.map