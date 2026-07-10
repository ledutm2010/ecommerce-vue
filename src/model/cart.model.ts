import { Product } from "./product.model"

export interface CartItem {
    product: Product
    quantity: number
}

export class Cart {
    constructor(public items: CartItem[] = []) {}

    addItem(product: Product, quantity: number) {
        const exists = this.items.some(
            item => item.product.id === product.id
        )

        if (exists) {
            this.items = this.items.map(item =>
                item.product.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            )
        } else {
            this.items = [
                ...this.items,
                { product, quantity }
            ]
        }

        // 🔥 força reatividade
        this.items = [...this.items]
    }

    removeItem(productId: number) {
        this.items = this.items
            .map(item =>
                item.product.id === productId
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
            .filter(item => item.quantity > 0)

        // 🔥 força reatividade
        this.items = [...this.items]
    }

    removeAll(productId: number) {
        this.items = this.items.filter(
            item => item.product.id !== productId
        )

        // 🔥 força reatividade
        this.items = [...this.items]
    }

    getTotalItems(): number {
        return this.items.reduce((total, item) => {
            return total + item.quantity
        }, 0)
    }

    getFinalPrice(): number {
        return this.items.reduce((total, item) => {
            const discount = item.product.discount || 0

            const discountedPrice =
                item.product.price * (1 - discount / 100)

            return total + (discountedPrice * item.quantity)
        }, 0)
    }
}