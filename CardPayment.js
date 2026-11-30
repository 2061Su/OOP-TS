"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Payment {
}
class CashPayment extends Payment {
    processPayment(amount) {
        console.log("Cash payment: " + amount);
    }
}
class CardPayment extends Payment {
    processPayment(amount) {
        console.log("Card payment: " + amount);
    }
}
const cash = new CashPayment();
const card = new CardPayment();
cash.processPayment(1000);
card.processPayment(2000);
//# sourceMappingURL=CardPayment.js.map