"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountHolder;
    constructor(accountHolder) {
        this.accountHolder = accountHolder;
    }
}
class SavingsAccount extends Account {
    interestRate;
    constructor(accountHolder, interestRate) {
        super(accountHolder);
        this.interestRate = interestRate;
    }
}
class CurrentAccount extends Account {
    overdraftLimit;
    constructor(accountHolder, overdraftLimit) {
        super(accountHolder);
        this.overdraftLimit = overdraftLimit;
    }
}
const savings = new SavingsAccount("Ram", 5);
const current = new CurrentAccount("Hari", 10000);
console.log(savings.accountHolder, savings.interestRate);
console.log(current.accountHolder, current.overdraftLimit);
//# sourceMappingURL=CurrentAccount.js.map