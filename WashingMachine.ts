abstract class Appliance {
    abstract operate(): void;

    turnOff(): void {
        console.log("Appliance turned off.");
    }
}

class Fan extends Appliance {
    operate(): void {
        console.log("Fan is running.");
    }
}

class WashingMachine extends Appliance {
    operate(): void {
        console.log("Washing machine is washing clothes.");
    }
}

const fan = new Fan();
const washingMachine = new WashingMachine();

fan.operate();
fan.turnOff();

washingMachine.operate();
washingMachine.turnOff();