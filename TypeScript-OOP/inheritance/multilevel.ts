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

class GraduateStudent extends Student {

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        public researchTopic: string
    ) {
        super(name, age, rollNo, course);
    }

    submitThesis(): void {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis submitted successfully");
    }

    publishPaper(): void {
        console.log("Research paper published successfully");
    }
}


// Person object

let person = new Person("Ravi", 40);
person.displayPerson();


// Student object

console.log("\nStudent Details");

let student = new Student("Priya", 20, 102, "CSE");

student.displayPerson();
student.attendClass();


// GraduateStudent object

console.log("\nGraduate Student Details");

let graduate = new GraduateStudent(
    "Purnima",
    21,
    101,
    "CSE",
    "Artificial Intelligence"
);

graduate.displayPerson();
graduate.attendClass();
graduate.submitThesis();
graduate.publishPaper();

export {};