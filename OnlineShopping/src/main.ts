import { Admin } from "./models/Admin.js";
import { Customer } from "./models/Customer.js";
import { Product } from "./models/Product.js";
import { Storage } from "./generics/Storage.js";
import { ShoppingUtils } from "./utils/ShoppingUtils.js";

type Order = {
    orderId: number;
    productName: string;
    quantity: number;
    total: number;
};

let admin = new Admin(101, "Sai", "sai@gmail.com");
let customer = new Customer(201, "Puri", "puri@gmail.com");

console.log("----- Admin Details -----");

admin.login();
admin.displayRole();

let p1 = new Product(1, "Laptop", 50000);
let p2 = new Product(2, "Mobile", 20000);
let p3 = new Product(3, "Headphones", 2000);

admin.addProduct(p1);
admin.addProduct(p2);
admin.addProduct(p3);

admin.updateProduct(2, 18000);
admin.deleteProduct(3);

console.log("\n----- Customer Details -----");

customer.login();
customer.displayRole();
customer.viewProducts(admin.getProducts());

console.log("\n----- Placing Orders -----");

customer.placeOrder("Laptop");
customer.placeOrder("Mobile", 2);
customer.placeOrder("Mobile", 2, "SAVE10");

console.log("\n----- Order Calculation -----");

let total = ShoppingUtils.calculateTotal(p2.getPrice(), 2);
let discount = ShoppingUtils.calculateDiscount(total, 10);
let finalAmount = total - discount;

let order: Order = {
    orderId: ShoppingUtils.generateOrderId(),
    productName: p2.getProductName(),
    quantity: 2,
    total: finalAmount
};

console.log("Order ID:", order.orderId);
console.log("Total Amount:", total);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);

console.log("\n----- Generic Storage -----");

let productStorage = new Storage<Product>();
let customerStorage = new Storage<Customer>();
let orderStorage = new Storage<Order>();

for (let product of admin.getProducts()) {
    productStorage.addItem(product);
}

customerStorage.addItem(customer);
orderStorage.addItem(order);

console.log("Products:", productStorage.getAllItems());
console.log("Customers:", customerStorage.getAllItems());
console.log("Orders:", orderStorage.getAllItems());

console.log(
    "First Product:",
    productStorage.getItem(0).getProductName()
);

console.log("\n----- Price Validation -----");

try {
    p1.setPrice(-500);
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}