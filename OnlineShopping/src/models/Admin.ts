import { User } from "./User.js";
import { Product } from "./Product.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";

export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    displayRole(): void {
        console.log("Role: Admin");
        console.log("Admin ID:", this.userId);
    }

    addProduct(product: Product): void {
        this.products.push(product);
        console.log(product.getProductName() + " added");
    }

    updateProduct(id: number, price: number): void {

        let product = this.products.find(
            p => p.getProductId() === id
        );

        if (product) {
            product.setPrice(price);
            console.log("Product updated successfully");
        } else {
            console.log("Product not found");
        }
    }

    deleteProduct(id: number): void {

        let index = this.products.findIndex(
            p => p.getProductId() === id
        );

        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully");
        } else {
            console.log("Product not found");
        }
    }

    getProducts(): Product[] {
        return this.products;
    }
}