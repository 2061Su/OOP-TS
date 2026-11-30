"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Appliance {
    turnOff() {
        console.log("Appliance turned off.");
    }
}
class Fan extends Appliance {
    operate() {
        console.log("Fan is running.");
    }
}
class WashingMachine extends Appliance {
    operate() {
        console.log("Washing machine is washing clothes.");
    }
}
const fan = new Fan();
const washingMachine = new WashingMachine();
fan.operate();
fan.turnOff();
washingMachine.operate();
washingMachine.turnOff();
//# sourceMappingURL=WashingMachine.js.map