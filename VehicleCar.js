"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    move() {
        console.log("Vehicle is moving.");
    }
}
class Car extends Vehicle {
    move() {
        console.log("Car is driving.");
    }
}
class Bike extends Vehicle {
    move() {
        console.log("Bike is riding.");
    }
}
class Airplane extends Vehicle {
    move() {
        console.log("Airplane is flying.");
    }
}
const car = new Car();
const bike = new Bike();
const airplane = new Airplane();
car.move();
bike.move();
airplane.move();
//# sourceMappingURL=VehicleCar.js.map