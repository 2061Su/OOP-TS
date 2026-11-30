class Employee {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public setSalary(salary: number): void {
        this.salary = salary;
    }

    public getSalary(): number {
        return this.salary;
    }
}

const employee = new Employee("Ram", 30000);
employee.setSalary(40000);

console.log("Salary: " + employee.getSalary());