abstract class Payment {
    abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Cash payment: " + amount);
    }
}

class CardPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Card payment: " + amount);
    }
}

const cash = new CashPayment();
const card = new CardPayment();

cash.processPayment(1000);
card.processPayment(2000);