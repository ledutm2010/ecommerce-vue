<script setup lang="ts">
import { ref } from "vue"
import Button from "primevue/button"
import { cartStore } from "../store/cart"
import { auth } from "../store/auth"

import { useRouter } from "vue-router"

const router = useRouter()

// 🌙 DARK MODE
const darkMode = ref(false)

function toggleDarkMode() {
  darkMode.value = !darkMode.value
  document.documentElement.classList.toggle("dark")
}

// 🛒 CART
function toggleCart() {
  cartStore.cartOpen = !cartStore.cartOpen
}

// 📋 MENU LATERAL
const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

// 🔐 AUTH
function loginUser() {
  auth.loginAsUser()

  console.log("AUTH:", auth)

  menuOpen.value = false
  router.push("/")
}

function loginAdmin() {
  auth.loginAsAdmin()

  console.log("AUTH:", auth)

  menuOpen.value = false
  router.push("/admin/products")
}

function logout() {
  auth.logout()
  menuOpen.value = false
}
</script>

<template>
  <div :class="darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100'" class="min-h-screen">

    <!-- HEADER -->
    <header class="flex justify-between items-center p-4 bg-blue-600 text-white">
      <div class="flex items-center gap-3">

        <!-- 🍔 MENU (AGORA NA ESQUERDA) -->
        <Button icon="pi pi-bars" class="p-button-text text-white" @click="toggleMenu" />

        <h1 class="text-xl font-bold">🛍️ DevStore</h1>

      </div>

      <div class="flex gap-3 items-center">

        <!-- MENU -->
        <router-link to="/">
          <Button label="Home" />
        </router-link>

        <router-link to="/checkout">
          <Button label="Checkout" />
        </router-link>

        <Button icon="pi pi-moon" @click="toggleDarkMode" />

        <!-- CARRINHO -->
        <Button icon="pi pi-shopping-cart" @click="toggleCart" />

      </div>
    </header>

    <!-- CONTEÚDO -->
    <router-view />

    <!-- ================= MENU LATERAL ================= -->

    <!-- OVERLAY MENU -->
    <div
      v-if="menuOpen"
      class="fixed inset-0 bg-black/30 z-40"
      @click="toggleMenu"
    />

    <!-- SIDEBAR -->
    <div
      class="fixed top-0 left-0 w-64 h-full bg-white dark:bg-gray-800 shadow-xl z-50 transition-transform duration-300"
      :class="menuOpen ? 'translate-x-0' : '-translate-x-full'"
    >

      <div class="flex justify-between p-4 border-b">
        <h2 class="font-bold">Menu</h2>
        <Button icon="pi pi-times" @click="toggleMenu" />
      </div>

      <div class="p-4 flex flex-col gap-3">

        <p class="text-sm text-gray-500">
          {{ auth.isAuthenticated ? 'Logado como ' + auth.role : 'Não logado' }}
        </p>

        <Button label="Login User" @click="loginUser" />
        <Button label="Login Admin" severity="warning" @click="loginAdmin" />
        <Button label="Logout" severity="danger" @click="logout" />

      </div>

    </div>

    <!-- ================= CARRINHO ================= -->

    <!-- OVERLAY -->
    <div
      v-if="cartStore.cartOpen"
      class="fixed inset-0 bg-black/30 z-40"
      @click="toggleCart"
    ></div>

    <!-- DRAWER -->
    <div
      class="fixed top-0 right-0 w-96 h-full bg-white dark:bg-gray-800 shadow-xl transition-all duration-300 z-50"
      :class="cartStore.cartOpen ? 'translate-x-0' : 'translate-x-full'"
    >

      <div class="flex justify-between p-4 border-b">
        <h2 class="font-bold text-lg">Carrinho</h2>
        <Button icon="pi pi-times" @click="toggleCart" />
      </div>

      <!-- VAZIO -->
      <div v-if="cartStore.cart.items.length === 0" class="p-4 text-center text-gray-500">
        🛒 Carrinho vazio
      </div>

      <!-- ITENS -->
      <div v-else>
        <div
          v-for="item in cartStore.cart.items"
          :key="item.product.id"
          class="p-4 border-b flex justify-between items-center"
        >
          <div>
            <strong>{{ item.product.name }}</strong>
            <p class="text-sm text-gray-500">
              Qtd: {{ item.quantity }}
            </p>
          </div>
        </div>
      </div>

      <!-- TOTAL -->
      <div class="p-4 border-t font-bold flex justify-between">
        <span>Total</span>
        <span>
          {{
            new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            }).format(cartStore.cart.getFinalPrice())
          }}
        </span>
      </div>

      <!-- CHECKOUT -->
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