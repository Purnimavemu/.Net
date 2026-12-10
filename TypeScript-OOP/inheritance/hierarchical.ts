class BankAccount {

    constructor(
        public accountNumber: number,
        public balance: number
    ) {}

    deposit(amount: number): void {

        if (amount <= 0) {
            throw new Error("Invalid deposit amount");
        }

        this.balance += amount;

        console.log("Deposited:", amount);
        console.log("Current Balance:", this.balance);
    }

    withdraw(amount: number): void {

        if (amount <= 0) {
            throw new Error("Invalid withdrawal amount");
        }

        if (amount > this.balance) {
            throw new Error("Insufficient balance");
        }

        this.balance -= amount;

        console.log("Withdrawn:", amount);
        console.log("Remaining Balance:", this.balance);
    }
}

class SavingsAccount extends BankAccount {

    constructor(
        accountNumber: number,
        balance: number,
        public interestRate: number
    ) {
        super(accountNumber, balance);
    }

    calculateInterest(): void {

        let interest = this.balance * this.interestRate / 100;

        console.log("Interest Amount:", interest);
    }
}

class CurrentAccount extends BankAccount {

    constructor(
        accountNumber: number,
        balance: number,
        public overdraftLimit: number
    ) {
        super(accountNumber, balance);
    }

    checkOverdraft(): void {

        console.log("Overdraft Limit:", this.overdraftLimit);

        console.log(
            "Total Available Funds:",
            this.balance + this.overdraftLimit
        );
    }
}


// Object creation

let bank = new BankAccount(10001, 5000);

let savings = new SavingsAccount(10002, 10000, 5);

let current = new CurrentAccount(10003, 20000, 5000);


try {

    console.log("Bank Account:", bank.accountNumber);

    bank.deposit(1000);
    bank.withdraw(500);


    console.log("\nSavings Account:", savings.accountNumber);

    savings.deposit(2000);
    savings.withdraw(1000);
    savings.calculateInterest();


    console.log("\nCurrent Account:", current.accountNumber);

    current.deposit(5000);
    current.withdraw(3000);
    current.checkOverdraft();

} catch (error) {

    console.log("Error:", (error as Error).message);
}

export {};