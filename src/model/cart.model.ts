import { Product } from "./product.model"

export interface CartItem {
    product: Product
    quantity: number
}

export class Cart {
    constructor(public items: CartItem[] = []) {}

    addItem(product: Product, quantity: number) {
        const item = this.items.find(
            item => item.product.id === product.id
        )

        if (item) {
            item.quantity += quantity
        } else {
            this.items.push({
                product,
                quantity
            })
        }
    }

    removeItem(productId: number) {
        const index = this.items.findIndex(
            item => item.product.id === productId
        )

        if (index !== -1) {
            if (this.items[index].quantity > 1) {
                this.items[index].quantity--
            } else {
                this.items.splice(index, 1)
            }
        }
    }

    // ✅ AGORA FUNCIONA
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