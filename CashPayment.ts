class Payment {
    pay(): void {
        console.log("Making payment.");
    }
}

class CashPayment extends Payment {
    pay(): void {
        console.log("Payment made using cash.");
    }
}

class CardPayment extends Payment {
    pay(): void {
        console.log("Payment made using card.");
    }
}

class OnlinePayment extends Payment {
    pay(): void {
        console.log("Payment made online.");
    }
}

const cash = new CashPayment();
const card = new CardPayment();
const online = new OnlinePayment();

cash.pay();
card.pay();
online.pay();