"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Laptop {
    brand;
    model;
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    turnOn() {
        console.log("Laptop is turned on.");
    }
}
class Mobile {
    brand;
    model;
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    turnOn() {
        console.log("Mobile is turned on.");
    }
}
const laptop = new Laptop("Dell", "Inspiron");
const mobile = new Mobile("Samsung", "S24");
laptop.turnOn();
mobile.turnOn();
//# sourceMappingURL=DeviceInterface.js.map