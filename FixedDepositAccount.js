"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
}
class SavingsAccount extends Account {
    calculateInterest() {
        return 500;
    }
}
class FixedDepositAccount extends Account {
    calculateInterest() {
        return 1000;
    }
}
const savings = new SavingsAccount();
const fixedDeposit = new FixedDepositAccount();
console.log("Savings Interest: " + savings.calculateInterest());
console.log("Fixed Deposit Interest: " + fixedDeposit.calculateInterest());
//# sourceMappingURL=FixedDepositAccount.js.map