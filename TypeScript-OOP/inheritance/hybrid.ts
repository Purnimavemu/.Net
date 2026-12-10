// Diagram 1: University Management System

class Person {

    constructor(public name: string, public age: number) {}

    displayDetails(): void {

        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {

    constructor(
        name: string,
        age: number,
        public rollNo: number
    ) {
        super(name, age);
    }

    attendClass(): void {

        console.log("Roll Number:", this.rollNo);
        console.log(this.name + " is attending class");
    }
}

class Teacher extends Person {

    constructor(
        name: string,
        age: number,
        public subject: string
    ) {
        super(name, age);
    }

    teach(): void {

        console.log(this.name + " is teaching " + this.subject);
    }
}

interface Researcher {

    conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {

    constructor(
        name: string,
        age: number,
        rollNo: number,
        public researchTopic: string
    ) {
        super(name, age, rollNo);
    }

    conductResearch(): void {

        console.log("Conducting research on:", this.researchTopic);
    }

    submitThesis(): void {

        console.log("Thesis submitted successfully");
    }
}


// Object creation

console.log("University Management System");

let person = new Person("Ravi", 40);
person.displayDetails();


console.log("\nStudent Details");

let student = new Student("Priya", 20, 102);

student.displayDetails();
student.attendClass();


console.log("\nTeacher Details");

let teacher = new Teacher("Ramesh", 35, "Machine Learning");

teacher.displayDetails();
teacher.teach();


console.log("\nResearch Student Details");

let researcher = new ResearchStudent(
    "Purnima",
    21,
    101,
    "Deep Learning"
);

researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();