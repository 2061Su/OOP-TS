class Shape {
    display(): void {
        console.log("This is a shape.");
    }
}

class Circle extends Shape {
    display(): void {
        console.log("This is a circle.");
    }
}

class Square extends Shape {
    display(): void {
        console.log("This is a square.");
    }
}

const circle = new Circle();
const square = new Square();

circle.display();
square.display();