import type { CartItem } from "./cartItem.model";
import type { Product } from "./product.model";

export class Cart {

    constructor(
        public items: CartItem[] = []
    ) {}

    addItem(
        product: Product,
        quantity: number
    ) {

        const item = this.items.find(
            i => i.product.id === product.id
        );

        if (item) {

            item.quantity += quantity;

        } else {
            this.items.push({
                product,
                quantity
            });

        }

        this.items = [...this.items];

    }

    removeItem(productId: string) {
        this.items = this.items
            .map(item =>
                item.product.id === productId
                    ? {
                        ...item,
                        quantity: item.quantity - 1
                    }
                    : item
            )
            .filter(item => item.quantity > 0);

        this.items = [...this.items];

    }

    removeAll(productId: string) {
        this.items = this.items.filter(
            item => item.product.id !== productId
        );

        this.items = [...this.items];
    }

    getTotalItems() {
        return this.items.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }

    getFinalPrice() {
        return this.items.reduce((total, item) => {
            const discount = item.product.discount ?? 0;
            const price = item.product.price * (1 - discount / 100);
            return total + price * item.quantity;
        }, 0);
    }
}