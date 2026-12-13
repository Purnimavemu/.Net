import { Employee, EmployeeDetails } from "./Employee.js";

export class Manager extends Employee {

    teamSize: number;

    constructor(details: EmployeeDetails, teamSize: number) {

        super(details);
        this.teamSize = teamSize;
    }

    displayEmployee(): void {

        super.displayEmployee();

        console.log("Role: Manager");
        console.log("Team Size:", this.teamSize);
    }
}