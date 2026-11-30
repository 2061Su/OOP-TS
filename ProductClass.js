"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    stock = 0;
    addStock(quantity) {
        this.stock += quantity;
    }
    sellProduct(quantity) {
        if (quantity <= this.stock) {
            this.stock -= quantity;
        }
        else {
            console.log("Not enough stock!");
        }
    }
    displayStock() {
        console.log("Available Stock: " + this.stock);
    }
}
const product = new Product();
product.addStock(50);
product.sellProduct(20);
product.displayStock();
//# sourceMappingURL=ProductClass.js.map