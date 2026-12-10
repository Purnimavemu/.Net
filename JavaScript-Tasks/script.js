
// Function to display output on webpage and console
function display(id, message) {
    console.log(message);
    document.querySelector("#" + id).textContent += message + "\n";
}


// ==========================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// ==========================================

// let and const are keywords
// studentName and marks are identifiers
// "Purnima" and 85 are literals
// =, +, / are operators
// ; , () are separators

let studentName = "Purnima";
let studentAge = 21;
const college = "SR Gudlavalleru Engineering College";

let marks1 = 85;
let marks2 = 90;
let marks3 = 80;

let total = marks1 + marks2 + marks3;
let average = total / 3;

display("student", "Student Name: " + studentName);
display("student", "Age: " + studentAge);
display("student", "College: " + college);
display("student", "Total Marks: " + total);
display("student", "Average Marks: " + average);


// ==========================================
// 2. VARIABLES - VAR, LET AND CONST
// ==========================================

// var supports reassignment and redeclaration

var course = "Java";
display("variables", "Original var: " + course);

course = "Python";
display("variables", "After reassignment: " + course);

var course = "Machine Learning";
display("variables", "After redeclaration: " + course);


// let supports reassignment but not redeclaration
// in the same scope

let semester = 7;
display("variables", "\nOriginal let: " + semester);

semester = 8;
display("variables", "After reassignment: " + semester);

// let semester = 9;  // SyntaxError


// const does not support reassignment or redeclaration

const rollNumber = 101;
display("variables", "\nOriginal const: " + rollNumber);

try {
    rollNumber = 102;
} catch (error) {
    display("variables", "Const Error: " + error.message);
}


// Block scope demonstration

{
    var a = 10;
    let b = 20;
    const c = 30;

    display("variables", "\nInside block:");
    display("variables", "var: " + a);
    display("variables", "let: " + b);
    display("variables", "const: " + c);
}

display("variables", "Outside block var: " + a);

try {
    display("variables", b);
} catch (error) {
    display("variables", "let Error: " + error.message);
}

try {
    display("variables", c);
} catch (error) {
    display("variables", "const Error: " + error.message);
}


// ==========================================
// 3. HOISTING
// ==========================================

// var hoisting

display("hoisting", "var before declaration: " + x);

var x = 100;

display("hoisting", "var after declaration: " + x);


// let hoisting

try {
    display("hoisting", y);
} catch (error) {
    display("hoisting", "\nlet Error: " + error.message);
}

let y = 200;

display("hoisting", "let after declaration: " + y);


// const hoisting

try {
    display("hoisting", z);
} catch (error) {
    display("hoisting", "\nconst Error: " + error.message);
}

const z = 300;

display("hoisting", "const after declaration: " + z);


// ==========================================
// 4. JAVASCRIPT DATA TYPES
// ==========================================

// Number
let marks = 95;
display("datatypes", "Number: " + marks);
display("datatypes", "Type: " + typeof marks);


// String
let name = "Purnima";
display("datatypes", "\nString: " + name);
display("datatypes", "Type: " + typeof name);


// Boolean
let isPassed = true;
display("datatypes", "\nBoolean: " + isPassed);
display("datatypes", "Type: " + typeof isPassed);


// Undefined
let grade;
display("datatypes", "\nUndefined: " + grade);
display("datatypes", "Type: " + typeof grade);


// Null
let result = null;
display("datatypes", "\nNull: " + result);
display("datatypes", "Type: " + typeof result);


// BigInt
let largeNumber = 12345678901234567890n;
display("datatypes", "\nBigInt: " + largeNumber);
display("datatypes", "Type: " + typeof largeNumber);


// Symbol
let studentId = Symbol("ID101");
display("datatypes", "\nSymbol: " + studentId.toString());
display("datatypes", "Type: " + typeof studentId);


// Object
let student = {
    name: "Purnima",
    branch: "CSE",
    cgpa: 8.41
};

display("datatypes", "\nObject: " + JSON.stringify(student));
display("datatypes", "Type: " + typeof student);


// ==========================================
// 5. ARRAY BUILT-IN FUNCTIONS
// ==========================================

// Direct initialization of 10 student names

let students = [
    "Purnima",
    "Harini",
    "Krishna",
    "Ravi",
    "Anjali",
    "Sneha",
    "Arjun",
    "Divya",
    "Kiran",
    "Priya"
];

display("arrays", "Original Array:");
display("arrays", students.join(", "));


// 1. push() - Add element at the end

display("arrays", "\n1. push()");
display("arrays", "Before: " + students);

students.push("Rahul");

display("arrays", "After: " + students);


// 2. pop() - Remove last element

display("arrays", "\n2. pop()");
display("arrays", "Before: " + students);

let removedLast = students.pop();

display("arrays", "Removed: " + removedLast);
display("arrays", "After: " + students);


// 3. shift() - Remove first element

display("arrays", "\n3. shift()");
display("arrays", "Before: " + students);

let removedFirst = students.shift();

display("arrays", "Removed: " + removedFirst);
display("arrays", "After: " + students);


// 4. unshift() - Add element at the beginning

display("arrays", "\n4. unshift()");
display("arrays", "Before: " + students);

students.unshift("Purnima");

display("arrays", "After: " + students);


// 5. slice() - Extract part of an array

display("arrays", "\n5. slice()");

let selectedStudents = students.slice(0, 3);

display("arrays", "Original: " + students);
display("arrays", "Selected: " + selectedStudents);


// 6. splice() - Add, remove or replace elements

display("arrays", "\n6. splice()");
display("arrays", "Before: " + students);

students.splice(2, 1, "Meghana");

display("arrays", "After: " + students);


// 7. indexOf() - Find index of an element

display("arrays", "\n7. indexOf()");

let index = students.indexOf("Purnima");

display("arrays", "Index of Purnima: " + index);


// 8. includes() - Check whether element exists

display("arrays", "\n8. includes()");

let exists = students.includes("Harini");

display("arrays", "Harini exists: " + exists);


// 9. join() - Convert array into a string

display("arrays", "\n9. join()");

let studentString = students.join(" | ");

display("arrays", studentString);


// 10. concat() - Combine two arrays

display("arrays", "\n10. concat()");

let newStudents = ["Rahul", "Varun"];

let combinedStudents = students.concat(newStudents);

display("arrays", "Original: " + students);
display("arrays", "Combined: " + combinedStudents);


// 11. reverse() - Reverse the array

display("arrays", "\n11. reverse()");
display("arrays", "Before: " + students);

students.reverse();

display("arrays", "After: " + students);


// 12. sort() - Sort elements alphabetically

display("arrays", "\n12. sort()");
display("arrays", "Before: " + students);

students.sort();

display("arrays", "After: " + students);


// 13. forEach() - Iterate through each element

display("arrays", "\n13. forEach()");

students.forEach(function(student, index) {
    display("arrays", (index + 1) + ". " + student);
});


// 14. map() - Create a modified array

display("arrays", "\n14. map()");

let upperCaseNames = students.map(function(student) {
    return student.toUpperCase();
});

display("arrays", "Original: " + students);
display("arrays", "Uppercase: " + upperCaseNames);


// 15. filter() - Return all matching elements

display("arrays", "\n15. filter()");

let filteredStudents = students.filter(function(student) {
    return student.startsWith("P");
});

display("arrays", "Names starting with P: " + filteredStudents);


// 16. find() - Return the first matching element

display("arrays", "\n16. find()");

let foundStudent = students.find(function(student) {
    return student.startsWith("P");
});

display("arrays", "First name starting with P: " + foundStudent);
