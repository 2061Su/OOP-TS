"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    studentId;
    constructor(name, age, studentId) {
        super(name, age);
        this.studentId = studentId;
    }
    displayDetails() {
        console.log(this.name, this.age, this.studentId);
    }
}
const student = new Student("Ram", 21, 101);
student.displayDetails();
//# sourceMappingURL=PersonAndStudent.js.map