export namespace ShoppingUtils {

    let orderId: number = 1000;

    export function calculateDiscount(
        price: number,
        discount: number
    ): number {

        return price * discount / 100;
    }

    export function calculateTotal(
        price: number,
        quantity: number
    ): number {

        return price * quantity;
    }

    export function generateOrderId(): number {
        return ++orderId;
    }
}