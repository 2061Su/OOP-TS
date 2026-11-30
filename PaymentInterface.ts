interface Payment {
    pay(amount: number): void;
}

class CashPayment implements Payment {
    pay(amount: number): void {
        console.log("Paid " + amount + " using cash.");
    }
}

class CardPayment implements Payment {
    pay(amount: number): void {
        console.log("Paid " + amount + " using card.");
    }
}

const cash = new CashPayment();
const card = new CardPayment();

cash.pay(1000);
card.pay(2000);