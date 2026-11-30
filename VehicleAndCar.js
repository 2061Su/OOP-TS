"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    brand;
    speed;
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
}
class Car extends Vehicle {
    numberOfDoors;
    constructor(brand, speed, numberOfDoors) {
        super(brand, speed);
        this.numberOfDoors = numberOfDoors;
    }
    displayDetails() {
        console.log(this.brand, this.speed, this.numberOfDoors);
    }
}
const car = new Car("Toyota", 120, 4);
car.displayDetails();
//# sourceMappingURL=VehicleAndCar.js.map