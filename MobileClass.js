"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Mobile {
    price = 0;
    setPrice(price) {
        this.price = price;
    }
    getPrice() {
        return this.price;
    }
}
const mobile = new Mobile();
mobile.setPrice(50000);
console.log("Mobile Price: " + mobile.getPrice());
//# sourceMappingURL=MobileClass.js.map