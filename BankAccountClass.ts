class BankAccount {
    private balance: number = 0;

    public deposit(amount: number): void {
        this.balance += amount;
    }

    public withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient balance!");
        }
    }

    public displayBalance(): void {
        console.log("Final Balance: " + this.balance);
    }
}

const account = new BankAccount();
account.deposit(5000);
account.withdraw(2000);
account.displayBalance();