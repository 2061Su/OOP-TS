abstract class Account {
    abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
    calculateInterest(): number {
        return 500;
    }
}

class FixedDepositAccount extends Account {
    calculateInterest(): number {
        return 1000;
    }
}

const savings = new SavingsAccount();
const fixedDeposit = new FixedDepositAccount();

console.log("Savings Interest: " + savings.calculateInterest());
console.log("Fixed Deposit Interest: " + fixedDeposit.calculateInterest());