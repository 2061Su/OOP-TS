class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    studentId: number;

    constructor(name: string, age: number, studentId: number) {
        super(name, age);
        this.studentId = studentId;
    }

    displayDetails(): void {
        console.log(this.name, this.age, this.studentId);
    }
}

const student = new Student("Ram", 21, 101);
student.displayDetails();