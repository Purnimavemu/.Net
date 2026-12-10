class Person {

    constructor(public name: string, public age: number) {}

    displayPerson(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {

    constructor(
        name: string,
        age: number,
        public rollNo: number,
        public course: string
    ) {
        super(name, age);
    }

    attendClass(): void {
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
        console.log(this.name + " is attending class");
    }
}

let student = new Student("Purnima", 21, 101, "CSE");

student.displayPerson();
student.attendClass();

export {};