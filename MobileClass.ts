class Mobile {
    private price: number = 0;

    public setPrice(price: number): void {
        this.price = price;
    }

    public getPrice(): number {
        return this.price;
    }
}

const mobile = new Mobile();
mobile.setPrice(50000);

console.log("Mobile Price: " + mobile.getPrice());