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
            this.items = this.items.map(item => {
                if (item.product.id === product.id) {
                    return {
                        ...item,
                        quantity: item.quantity + quantity
                    }
                }
                return item
            })
        } else {
            this.items = [
                ...this.items,
                { product, quantity }
            ]
        }
    }

    removeItem(productId: number) {
        this.items = this.items
            .map(item => {
                if (item.product.id === productId) {
                    return {
                        ...item,
                        quantity: item.quantity - 1
                    }
                }
                return item
            })
            .filter(item => item.quantity > 0)
    }

    removeAll(productId: number) {
        this.items = this.items.filter(
            item => item.product.id !== productId
        )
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