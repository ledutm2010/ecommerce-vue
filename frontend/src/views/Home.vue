<script lang="ts">
import { defineComponent } from "vue"
import ProductCard from "../components/ProductCard.vue"

import type { Product } from "../model/product.model"
import type { Category } from "../model/category.model"
import { Cart } from "../model/cart.model"
import { cartStore } from "../store/cart"

// PrimeVue
import Button from "primevue/button"
import DataView from "primevue/dataview"
import InputNumber from "primevue/inputnumber"
import ConfirmDialog from "primevue/confirmdialog"
import Card from "primevue/card"
import { useConfirm } from "primevue/useconfirm"

export default defineComponent({
  name: "Home",

  components: {
    ProductCard,
    Button,
    DataView,
    InputNumber,
    ConfirmDialog,
    Card
  },

  setup() {
    const confirm = useConfirm()
    return { confirm }
  },

  data() {
    const category: Category = {
      id: 1,
      name: "Eletrônicos"
    }

    return {
      products: [
        { id: 1, name: "TV 50 Polegadas", price: 2500, image: "", category, discount: 10 },
        { id: 2, name: "Notebook", price: 3500, image: "", category, discount: 15 },
        { id: 3, name: "Smartphone", price: 2000, image: "", category, discount: 5 }
      ] as Product[]
    }
  },

  computed: {
    cartStore() {
      return cartStore
    },

    totalItems(): number {
      return cartStore.cart.getTotalItems()
    },

    finalPrice(): number {
      return cartStore.cart.getFinalPrice()
    }
  },

  methods: {
    addToCart(product: Product) {
      cartStore.cart.addItem(product, 1)
      cartStore.cart = new Cart([...cartStore.cart.items])
      cartStore.cartOpen = true
    },

    removeFromCart(product: Product) {
      cartStore.cart.removeItem(product.id)
      cartStore.cart = new Cart([...cartStore.cart.items])
    },

    removeAllFromCart(product: Product) {
      this.confirm.require({
        message: "Remover todos os itens deste produto?",
        header: "Confirmação",
        icon: "pi pi-exclamation-triangle",
        accept: () => {
          cartStore.cart.removeAll(product.id)
          cartStore.cart = new Cart([...cartStore.cart.items])
        }
      })
    },

    updateQuantity(product: Product, quantity: number) {
      if (quantity <= 0) {
        this.removeAllFromCart(product)
        return
      }

      const current = cartStore.cart.items.find(i => i.product.id === product.id)
      if (!current) return

      const diff = quantity - current.quantity

      if (diff > 0) {
        cartStore.cart.addItem(product, diff)
      } else if (diff < 0) {
        for (let i = 0; i < Math.abs(diff); i++) {
          cartStore.cart.removeItem(product.id)
        }
      }

      cartStore.cart = new Cart([...cartStore.cart.items])
    },

    toggleCart() {
      cartStore.cartOpen = !cartStore.cartOpen
    },

    formatCurrency(value: number): string {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(value)
    }
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">

    <ConfirmDialog />

    <!-- PRODUTOS -->
    <main class="p-6 max-w-7xl mx-auto">

      <h2 class="text-2xl font-bold mb-4">Produtos</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
        />
      </div>

    </main>

    <!-- OVERLAY -->
    <div
      v-if="cartStore.cartOpen"
      class="fixed inset-0 bg-black/30 z-40"
      @click="toggleCart"
    />

    <!-- DRAWER -->
    <div
      class="fixed top-0 right-0 w-96 h-full bg-white dark:bg-gray-800 shadow-xl transition-all duration-300 z-50"
      :class="cartStore.cartOpen ? 'translate-x-0' : 'translate-x-full'"
    >

      <!-- HEADER -->
      <div class="flex justify-between p-4 border-b">
        <h2 class="text-lg font-bold">Carrinho</h2>
        <Button icon="pi pi-times" @click="toggleCart" />
      </div>

      <!-- EMPTY -->
      <Card v-if="cartStore.cart.items.length === 0" class="m-4 text-center p-6">
        <template #content>
          <i class="pi pi-shopping-cart text-4xl text-gray-400 mb-3"></i>
          <p class="text-gray-500">Seu carrinho está vazio</p>
        </template>
      </Card>

      <!-- LISTA -->
      <DataView :value="cartStore.cart.items" layout="list" v-else>
        <template #list="{ items }">
          <div>
            <div
              v-for="item in items"
              :key="item.product.id"
              class="p-4 border-b flex justify-between items-center gap-3 flex-wrap"
            >

              <div>
                <strong>{{ item.product.name }}</strong>
                <p class="text-sm text-gray-500">
                  {{ formatCurrency(item.product.price) }}
                </p>

                <p class="text-sm font-semibold text-green-600">
                  {{ formatCurrency(item.product.price * item.quantity) }}
                </p>
              </div>

              <div class="flex items-center gap-2">
                <InputNumber
                  :modelValue="item.quantity"
                  @update:modelValue="val => updateQuantity(item.product, val)"
                  showButtons
                  buttonLayout="horizontal"
                  incrementButtonIcon="pi pi-plus"
                  decrementButtonIcon="pi pi-minus"
                  :min="0"
                />

                <Button
                  icon="pi pi-trash"
                  severity="danger"
                  @click="removeAllFromCart(item.product)"
                />
              </div>

            </div>
          </div>
        </template>
      </DataView>

      <!-- TOTAL -->
      <div class="p-4 border-t flex justify-between font-bold">
        <span>Total</span>
        <span>{{ formatCurrency(finalPrice) }}</span>
      </div>

      <!-- FINALIZAR -->
      <div class="p-4">
        <router-link to="/checkout">
          <Button
            label="Finalizar compra"
            icon="pi pi-credit-card"
            class="w-full"
            severity="success"
          />
        </router-link>
      </div>

    </div>

  </div>
</template>