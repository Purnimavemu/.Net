export class Product {

    private productId: number;
    private productName: string;
    private price: number = 0;

    constructor(id: number, name: string, price: number) {
        this.productId = id;
        this.productName = name;
        this.setPrice(price);
    }

    getProductId(): number {
        return this.productId;
    }

    getProductName(): string {
        return this.productName;
    }

    getPrice(): number {
        return this.price;
    }

    setProductId(id: number): void {
        this.productId = id;
    }

    setProductName(name: string): void {
        this.productName = name;
    }

    setPrice(price: number): void {
        if (price >= 0) {
            this.price = price;
        } else {
            throw new Error("Price cannot be negative");
        }
    }
}