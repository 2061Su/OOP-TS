"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    age = 0;
    setAge(age) {
        if (age >= 1 && age <= 100) {
            this.age = age;
        }
        else {
            console.log("Invalid age!");
        }
    }
    getAge() {
        return this.age;
    }
}
const person = new Person();
person.setAge(21);
console.log("Age: " + person.getAge());
//# sourceMappingURL=PersonClass.js.map