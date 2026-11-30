class Employee {
    name: string;
    salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends Employee {
    department: string;

    constructor(name: string, salary: number, department: string) {
        super(name, salary);
        this.department = department;
    }

    displayDetails(): void {
        console.log(this.name, this.salary, this.department);
    }
}

const manager = new Manager("Hari", 60000, "IT");
manager.displayDetails();