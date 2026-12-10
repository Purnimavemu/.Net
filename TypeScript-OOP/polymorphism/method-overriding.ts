// Diagram 1: Online Payment Application

namespace OnlinePayment {

    export class Payment {

        constructor(public amount: number) {}

        pay(): void {

            console.log("Processing payment:", this.amount);
        }
    }

    export class UPI extends Payment {

        constructor(
            amount: number,
            public upiId: string
        ) {
            super(amount);
        }

        override pay(): void {

            console.log("UPI ID:", this.upiId);
            console.log("UPI Payment Successful:", this.amount);
        }
    }

    export class CreditCard extends Payment {

        constructor(
            amount: number,
            public cardNumber: string
        ) {
            super(amount);
        }

        override pay(): void {

            console.log("Card Number:", this.cardNumber);
            console.log("Credit Card Payment Successful:", this.amount);
        }
    }

    export class NetBanking extends Payment {

        constructor(
            amount: number,
            public bankName: string
        ) {
            super(amount);
        }

        override pay(): void {

            console.log("Bank Name:", this.bankName);
            console.log("Net Banking Payment Successful:", this.amount);
        }
    }

    export class Customer {

        constructor(
            public customerId: number,
            public name: string
        ) {}

        makePayment(payment: Payment): void {

            console.log("\nCustomer ID:", this.customerId);
            console.log("Customer Name:", this.name);

            if (payment.amount <= 0) {
                throw new Error("Invalid payment amount");
            }

            payment.pay();
        }
    }
}


console.log("Online Payment Application");

let customer = new OnlinePayment.Customer(101, "Purnima");

let payments: OnlinePayment.Payment[] = [

    new OnlinePayment.UPI(1000, "demo@example"),

    new OnlinePayment.CreditCard(2500, "XXXX-XXXX-XXXX-1234"),

    new OnlinePayment.NetBanking(5000, "SBI")
];


for (let payment of payments) {

    try {

        customer.makePayment(payment);

    } catch (error) {

        console.log("Error:", (error as Error).message);
    }
}
// Diagram 2: Food Delivery Application

namespace FoodDelivery {

    export class Restaurant {

        constructor(public restaurantName: string) {}

        prepareFood(): void {

            console.log("Preparing food");
        }
    }

    export class PizzaRestaurant extends Restaurant {

        constructor(
            restaurantName: string,
            public pizzaType: string
        ) {
            super(restaurantName);
        }

        override prepareFood(): void {

            console.log("Restaurant:", this.restaurantName);
            console.log("Preparing Pizza:", this.pizzaType);
        }
    }

    export class BiryaniRestaurant extends Restaurant {

        constructor(
            restaurantName: string,
            public biryaniType: string
        ) {
            super(restaurantName);
        }

        override prepareFood(): void {

            console.log("Restaurant:", this.restaurantName);
            console.log("Preparing Biryani:", this.biryaniType);
        }
    }

    export class BurgerRestaurant extends Restaurant {

        constructor(
            restaurantName: string,
            public burgerType: string
        ) {
            super(restaurantName);
        }

        override prepareFood(): void {

            console.log("Restaurant:", this.restaurantName);
            console.log("Preparing Burger:", this.burgerType);
        }
    }

    export class Customer {

        constructor(
            public customerId: number,
            public name: string
        ) {}

        placeOrder(restaurant: Restaurant): void {

            console.log("\nCustomer ID:", this.customerId);
            console.log("Customer Name:", this.name);

            restaurant.prepareFood();

            console.log("Order placed successfully");
        }
    }
}


console.log("\nFood Delivery Application");

let foodCustomer = new FoodDelivery.Customer(102, "Purnima");


let restaurants: FoodDelivery.Restaurant[] = [

    new FoodDelivery.PizzaRestaurant(
        "Dominos",
        "Farmhouse Pizza"
    ),

    new FoodDelivery.BiryaniRestaurant(
        "Paradise",
        "Hyderabadi Biryani"
    ),

    new FoodDelivery.BurgerRestaurant(
        "Burger King",
        "Veg Burger"
    )
];


for (let restaurant of restaurants) {

    foodCustomer.placeOrder(restaurant);
}

export {};