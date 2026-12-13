import { Employee } from "./Employee.js";

export default class Department {

    departmentId: number;
    departmentName: string;
    employees: Employee[] = [];

    constructor(id: number, name: string) {

        this.departmentId = id;
        this.departmentName = name;
    }

    addEmployee(employee: Employee): void {
        this.employees.push(employee);
    }

    displayDepartment(): void {

        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);

        console.log("Employees:");

        for (let employee of this.employees) {
            console.log(employee.name);
        }
    }
}