"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CashPayment {
    pay(amount) {
        console.log("Paid " + amount + " using cash.");
    }
}
class CardPayment {
    pay(amount) {
        console.log("Paid " + amount + " using card.");
    }
}
const cash = new CashPayment();
const card = new CardPayment();
cash.pay(1000);
card.pay(2000);
//# sourceMappingURL=PaymentInterface.js.map