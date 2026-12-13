import { LogClass } from "../decorators/LogClass.js";
import { Required } from "../decorators/Required.js";

export type EmployeeType = "Permanent" | "Contract";

export interface EmployeeDetails {

    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
    type: EmployeeType;
    isActive: boolean;
    phone?: string;
}

@LogClass
export class Employee {

    @Required
    id: number;

    @Required
    name: string;

    @Required
    email: string;

    salary: number;
    department: string;
    type: EmployeeType;
    isActive: boolean;
    phone?: string;

    constructor(details: EmployeeDetails) {

        this.id = details.id;
        this.name = details.name;
        this.email = details.email;
        this.salary = details.salary;
        this.department = details.department;
        this.type = details.type;
        this.isActive = details.isActive;
        this.phone = details.phone;
    }

    displayEmployee(): void {

        console.log("Employee ID:", this.id);
        console.log("Name:", this.name);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
        console.log("Employee Type:", this.type);
        console.log("Active:", this.isActive);

        if (this.phone) {
            console.log("Phone:", this.phone);
        }
    }
}