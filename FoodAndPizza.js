"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Food {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}
class Pizza extends Food {
    size;
    constructor(name, price, size) {
        super(name, price);
        this.size = size;
    }
    displayDetails() {
        console.log(this.name, this.price, this.size);
    }
}
const pizza = new Pizza("Chicken Pizza", 500, "Large");
pizza.displayDetails();
//# sourceMappingURL=FoodAndPizza.js.map