import { User } from "./User.js";
import { Product } from "./Product.js";

export class Customer extends User {

    displayRole(): void {
        console.log("Role: Customer");
        console.log("Customer ID:", this.userId);
    }

    viewProducts(products: Product[]): void {

        console.log("Available Products:");

        for (let product of products) {
            console.log(
                product.getProductName(),
                product.getPrice()
            );
        }
    }

    placeOrder(productName: string): void;

    placeOrder(productName: string, quantity: number): void;

    placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        console.log("Product:", productName);
        console.log("Quantity:", quantity);

        if (couponCode) {
            console.log("Coupon:", couponCode);
        }

        console.log("Order placed successfully");
    }
}