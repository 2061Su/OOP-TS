"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    salary;
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
}
class Manager extends Employee {
    department;
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }
    displayDetails() {
        console.log(this.name, this.salary, this.department);
    }
}
const manager = new Manager("Hari", 60000, "IT");
manager.displayDetails();
//# sourceMappingURL=EmployeeAndManager.js.map