import { Employee } from "../models/Employee.js";
import { LogMethod } from "../decorators/LogMethod.js";

export class EmployeeService {

    private employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        console.log(employee.name + " added successfully");
    }

    @LogMethod
    updateSalary(id: number, salary: number): void {

        let employee = this.employees.find(
            e => e.id === id
        );

        if (employee) {

            if (salary >= 0) {
                employee.salary = salary;
                console.log("Salary updated successfully");
            } else {
                console.log("Invalid salary");
            }

        } else {
            console.log("Employee not found");
        }
    }

    deleteEmployee(id: number): void {

        let index = this.employees.findIndex(
            e => e.id === id
        );

        if (index !== -1) {
            this.employees.splice(index, 1);
            console.log("Employee deleted successfully");
        } else {
            console.log("Employee not found");
        }
    }

    displayEmployees(): void {

        for (let employee of this.employees) {

            employee.displayEmployee();
            console.log("--------------------");
        }
    }
}