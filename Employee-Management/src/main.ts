import { Employee } from "./models/Employee.js";
import Department from "./models/Department.js";
import { Manager } from "./models/Manager.js";
import { EmployeeService } from "./services/EmployeeService.js";

let service = new EmployeeService();

let emp1 = new Employee({
    id: 101,
    name: "Sai",
    email: "sai@gmail.com",
    salary: 30000,
    department: "IT",
    type: "Permanent",
    isActive: true,
    phone: "9876543210"
});

let emp2 = new Employee({
    id: 102,
    name: "Puri",
    email: "puri@gmail.com",
    salary: 35000,
    department: "IT",
    type: "Contract",
    isActive: true
});

let manager = new Manager({
    id: 103,
    name: "Rahul",
    email: "rahul@gmail.com",
    salary: 60000,
    department: "IT",
    type: "Permanent",
    isActive: true
}, 5);

console.log("\n----- Adding Employees -----");

service.addEmployee(emp1);
service.addEmployee(emp2);
service.addEmployee(manager);

console.log("\n----- Updating Salary -----");

service.updateSalary(102, 40000);

console.log("\n----- Employee Details -----");

service.displayEmployees();

console.log("\n----- Department Details -----");

let department = new Department(1, "IT");

department.addEmployee(emp1);
department.addEmployee(emp2);
department.addEmployee(manager);

department.displayDepartment();

console.log("\n----- Property Validation -----");

try {

    let emp3 = new Employee({
        id: 104,
        name: "",
        email: "employee@gmail.com",
        salary: 25000,
        department: "HR",
        type: "Permanent",
        isActive: true
    });

    service.addEmployee(emp3);

} catch (error) {

    if (error instanceof Error) {
        console.log(error.message);
    }
}

console.log("\n----- Deleting Employee -----");

service.deleteEmployee(102);

console.log("\n----- Remaining Employees -----");

service.displayEmployees();