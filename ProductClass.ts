class Product {
    private stock: number = 0;

    public addStock(quantity: number): void {
        this.stock += quantity;
    }

    public sellProduct(quantity: number): void {
        if (quantity <= this.stock) {
            this.stock -= quantity;
        } else {
            console.log("Not enough stock!");
        }
    }

    public displayStock(): void {
        console.log("Available Stock: " + this.stock);
    }
}

const product = new Product();
product.addStock(50);
product.sellProduct(20);
product.displayStock();