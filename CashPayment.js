"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Payment {
    pay() {
        console.log("Making payment.");
    }
}
class CashPayment extends Payment {
    pay() {
        console.log("Payment made using cash.");
    }
}
class CardPayment extends Payment {
    pay() {
        console.log("Payment made using card.");
    }
}
class OnlinePayment extends Payment {
    pay() {
        console.log("Payment made online.");
    }
}
const cash = new CashPayment();
const card = new CardPayment();
const online = new OnlinePayment();
cash.pay();
card.pay();
online.pay();
//# sourceMappingURL=CashPayment.js.map