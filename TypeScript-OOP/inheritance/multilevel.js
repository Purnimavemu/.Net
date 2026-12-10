class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
class Student extends Person {
    rollNo;
    course;
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    attendClass() {
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
        console.log(this.name + " is attending class");
    }
}
class GraduateStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis submitted successfully");
    }
    publishPaper() {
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
let graduate = new GraduateStudent("Purnima", 21, 101, "CSE", "Artificial Intelligence");
graduate.displayPerson();
graduate.attendClass();
graduate.submitThesis();
graduate.publishPaper();
export {};
