<script lang="ts">
import { defineComponent } from "vue"
import ProductCard from "./components/ProductCard.vue"

import type { Product } from "./model/product.model"
import type { Category } from "./model/category.model"
import { Cart } from "./model/cart.model"

export default defineComponent({
  name: "App",

  components: {
    ProductCard
  },

  data() {
    const category: Category = {
      id: 1,
      name: "Eletrônicos"
    }

    return {
      products: [
        {
          id: 1,
          name: "TV 50 Polegadas",
          price: 2500,
          image: "",
          category,
          discount: 10
        },
        {
          id: 2,
          name: "Notebook",
          price: 3500,
          image: "",
          category,
          discount: 15
        },
        {
          id: 3,
          name: "Smartphone",
          price: 2000,
          image: "",
          category,
          discount: 5
        }
      ] as Product[],

      cart: new Cart(),

      cartOpen: false
    }
  },

  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product, 1)
    },

    removeFromCart(product: Product) {
      this.cart.removeItem(product.id)
    },

    removeAllFromCart(product: Product) {
      this.cart.removeAll(product.id)
    },

    toggleCart() {
      this.cartOpen = !this.cartOpen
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
  <div class="app">

    <!-- HEADER -->
    <header class="header">
      <h1 class="logo">🛍️ DevStore</h1>

      <button class="cart-button" @click="toggleCart">
        🛒
        <span class="badge">{{ totalItems }}</span>
      </button>
    </header>

    <!-- CONTEÚDO -->
    <main class="container">

      <h2 class="title">Produtos</h2>

      <div class="products">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
        />
      </div>

    </main>

    <!-- OVERLAY -->
    <div v-if="cartOpen" class="overlay" @click="toggleCart"></div>

    <!-- CARRINHO -->
    <div class="drawer" :class="{ open: cartOpen }">

      <div class="drawer-header">
        <h2>🛒 Seu Carrinho</h2>
        <button class="close" @click="toggleCart">✕</button>
      </div>

      <div v-if="cart.items.length === 0" class="empty">
        <p>Seu carrinho está vazio 😢</p>
      </div>

      <div v-else class="items">
        <div
          v-for="item in cart.items"
          :key="item.product.id"
          class="cart-item"
        >
          <div class="info">
            <strong>{{ item.product.name }}</strong>
            <p>Qtd: {{ item.quantity }}</p>
          </div>

          <div class="actions">
            <button @click="addToCart(item.product)">+</button>
            <button @click="removeFromCart(item.product)">-</button>
            <button class="remove" @click="removeAllFromCart(item.product)">
              🗑
            </button>
          </div>
        </div>

        <div class="total">
          <span>Total</span>
          <strong>{{ formatCurrency(finalPrice) }}</strong>
        </div>
      </div>

    </div>

  </div>
</template>

<style>
* {
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  margin: 0;
  background: #f5f7fa;
}

/* APP */
.app {
  min-height: 100vh;
}

/* HEADER */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: #1976d2;
  color: white;
}

.logo {
  margin: 0;
}

/* BOTÃO CARRINHO */
.cart-button {
  position: relative;
  background: white;
  border: none;
  padding: 10px 15px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 18px;
}

.badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: red;
  color: white;
  font-size: 12px;
  padding: 3px 6px;
  border-radius: 50%;
}

/* CONTAINER */
.container {
  padding: 30px;
  max-width: 1200px;
  margin: auto;
}

.title {
  margin-bottom: 20px;
}

/* GRID PRODUTOS */
.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

/* OVERLAY */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 90;
}

/* DRAWER */
.drawer {
  position: fixed;
  top: 0;
  right: -350px;
  width: 320px;
  height: 100%;
  background: white;
  box-shadow: -6px 0 20px rgba(0,0,0,0.2);
  transition: 0.3s;
  z-index: 100;
  display: flex;
  flex-direction: column;
}

.drawer.open {
  right: 0;
}

/* HEADER DRAWER */
.drawer-header {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.close {
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
}

/* ITEMS */
.items {
  flex: 1;
  overflow-y: auto;
  padding: 15px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

/* ACTIONS */
.actions button {
  border: none;
  margin-left: 5px;
  padding: 5px 8px;
  border-radius: 6px;
  background: #1976d2;
  color: white;
  cursor: pointer;
}

.actions .remove {
  background: #e53935;
}

/* TOTAL */
.total {
  padding: 15px;
  border-top: 1px solid #eee;
  font-size: 18px;
  display: flex;
  justify-content: space-between;
}

/* EMPTY */
.empty {
  padding: 20px;
  text-align: center;
  color: gray;
}
</style>