"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    salary;
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    setSalary(salary) {
        this.salary = salary;
    }
    getSalary() {
        return this.salary;
    }
}
const employee = new Employee("Ram", 30000);
employee.setSalary(40000);
console.log("Salary: " + employee.getSalary());
//# sourceMappingURL=EmployeeClass.js.map