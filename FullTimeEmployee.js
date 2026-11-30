"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    calculateSalary() {
        return 0;
    }
}
class FullTimeEmployee extends Employee {
    calculateSalary() {
        return 50000;
    }
}
class PartTimeEmployee extends Employee {
    calculateSalary() {
        return 20000;
    }
}
const fullTime = new FullTimeEmployee();
const partTime = new PartTimeEmployee();
console.log("Full-Time Salary: " + fullTime.calculateSalary());
console.log("Part-Time Salary: " + partTime.calculateSalary());
//# sourceMappingURL=FullTimeEmployee.js.map