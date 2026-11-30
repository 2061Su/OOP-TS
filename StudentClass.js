"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}
const student = new Student("Sumit", 21);
student.displayDetails();
//# sourceMappingURL=StudentClass.js.map