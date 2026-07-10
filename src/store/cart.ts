import { reactive } from "vue"
import { Cart } from "../model/cart.model"
import type { Product } from "../model/product.model"

export const cartStore = reactive({
  cart: new Cart(),
  cartOpen: false,

  add(product: Product) {
    this.cart.addItem(product, 1)
    this.cart = new Cart([...this.cart.items])
    this.cartOpen = true
  },

  toggle() {
    this.cartOpen = !this.cartOpen
  }
})