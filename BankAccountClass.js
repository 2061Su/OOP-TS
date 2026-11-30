"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BankAccount {
    balance = 0;
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        }
        else {
            console.log("Insufficient balance!");
        }
    }
    displayBalance() {
        console.log("Final Balance: " + this.balance);
    }
}
const account = new BankAccount();
account.deposit(5000);
account.withdraw(2000);
account.displayBalance();
//# sourceMappingURL=BankAccountClass.js.map