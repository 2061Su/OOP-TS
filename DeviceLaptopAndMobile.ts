class Device {
    turnOn(): void {
        console.log("Device is turned on.");
    }
}

class Laptop extends Device {
}

class Mobile extends Device {
}

const laptop = new Laptop();
const mobile = new Mobile();

laptop.turnOn();
mobile.turnOn();