"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    brand;
    speed;
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    start() {
        console.log("Car started.");
    }
}
const car = new Car("Toyota", 120);
car.start();
//# sourceMappingURL=VehicleInterface.js.map