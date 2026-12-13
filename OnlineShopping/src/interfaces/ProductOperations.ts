import { Product } from "../models/Product.js";

export interface ProductOperations {

    addProduct(product: Product): void;

    updateProduct(id: number, price: number): void;

    deleteProduct(id: number): void;
}