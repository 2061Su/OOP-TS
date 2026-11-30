"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating.");
    }
}
class Dog extends Animal {
    bark() {
        console.log(this.name + " is barking.");
    }
}
const dog = new Dog("Tommy");
dog.eat();
dog.bark();
//# sourceMappingURL=AnimalAndDog.js.map