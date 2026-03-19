<script lang="ts">
import { defineComponent } from "vue"
import ProductCard from "./components/ProductCard.vue"

import type { Product } from "./model/product.model"
import type { Category } from "./model/category.model"
import { Cart } from "./model/cart.model"

// PrimeVue
import Button from "primevue/button"
import DataView from "primevue/dataview"
import InputNumber from "primevue/inputnumber"
import ConfirmDialog from "primevue/confirmdialog"
import Card from "primevue/card"
import { useConfirm } from "primevue/useconfirm"

export default defineComponent({
  name: "App",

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
      ] as Product[],

      cart: new Cart(),
      cartOpen: false,
      darkMode: false
    }
  },

  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product, 1)
      this.cart = new Cart([...this.cart.items])
      this.cartOpen = true
    },

    removeFromCart(product: Product) {
      this.cart.removeItem(product.id)
      this.cart = new Cart([...this.cart.items])
    },

    removeAllFromCart(product: Product) {
      this.confirm.require({
        message: "Remover todos os itens deste produto?",
        header: "Confirmação",
        icon: "pi pi-exclamation-triangle",
        accept: () => {
          this.cart.removeAll(product.id)
          this.cart = new Cart([...this.cart.items])
        }
      })
    },

    updateQuantity(product: Product, quantity: number) {
      if (quantity <= 0) {
        this.removeAllFromCart(product)
        return
      }

      const current = this.cart.items.find(i => i.product.id === product.id)
      if (!current) return

      const diff = quantity - current.quantity

      if (diff > 0) {
        this.cart.addItem(product, diff)
      } else if (diff < 0) {
        for (let i = 0; i < Math.abs(diff); i++) {
          this.cart.removeItem(product.id)
        }
      }

      this.cart = new Cart([...this.cart.items])
    },

    toggleCart() {
      this.cartOpen = !this.cartOpen
    },

    toggleDarkMode() {
      this.darkMode = !this.darkMode
      document.documentElement.classList.toggle("dark")
    },

    formatCurrency(value: number): string {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(value)
    }
  },

  computed: {
    totalItems(): number {
      return this.cart.getTotalItems()
    },

    finalPrice(): number {
      return this.cart.getFinalPrice()
    }
  }
})
</script>

<template>
  <div :class="darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100 text-black'" class="min-h-screen">

    <ConfirmDialog />

    <!-- HEADER -->
    <header class="flex justify-between items-center p-4 bg-blue-600 text-white">
      <h1 class="text-xl font-bold">🛍️ DevStore</h1>

      <div class="flex gap-4 items-center">

        <!-- DARK MODE -->
        <Button icon="pi pi-moon" @click="toggleDarkMode" />

        <!-- CARRINHO COM BADGE -->
        <div class="relative">
          <Button icon="pi pi-shopping-cart" @click="toggleCart" />

          <span
            v-if="totalItems > 0"
            class="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-bounce"
          >
            {{ totalItems }}
          </span>
        </div>

      </div>
    </header>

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

    <!-- OVERLAY (não bloqueia clique) -->
    <div v-if="cartOpen" class="fixed inset-0 bg-black/30 pointer-events-none z-40"></div>

    <!-- DRAWER -->
    <div
      class="fixed top-0 right-0 w-96 h-full bg-white dark:bg-gray-800 shadow-xl transition-all duration-300 ease-in-out z-50"
      :class="cartOpen ? 'translate-x-0' : 'translate-x-full'"
    >

      <div class="flex justify-between p-4 border-b">
        <h2 class="text-lg font-bold">Carrinho</h2>
        <Button icon="pi pi-times" @click="toggleCart" />
      </div>

      <!-- EMPTY STATE -->
      <Card v-if="cart.items.length === 0" class="m-4 text-center p-6">
        <template #content>
          <i class="pi pi-shopping-cart text-4xl text-gray-400 mb-3"></i>
          <p class="text-gray-500">Seu carrinho está vazio</p>
        </template>
      </Card>

      <!-- LISTA -->
      <DataView :value="cart.items" layout="list" v-else>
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

                <!-- SUBTOTAL -->
                <p class="text-sm font-semibold text-green-600">
                  {{ formatCurrency(item.product.price * item.quantity) }}
                </p>
              </div>

              <div class="flex items-center gap-2 shrink-0">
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
        <Button
          label="Finalizar compra"
          icon="pi pi-credit-card"
          class="w-full"
          severity="success"
        />
      </div>

    </div>

  </div>
</template>