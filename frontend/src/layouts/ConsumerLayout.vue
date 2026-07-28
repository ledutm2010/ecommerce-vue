<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"

import Button from "primevue/button"

import { cartStore } from "../store/cart"
import { useAuthStore } from "../stores/authStore"

// STORES
const auth = useAuthStore()
const router = useRouter()

// DARK MODE
const darkMode = ref(false)

function toggleDarkMode() {
  darkMode.value = !darkMode.value
  document.documentElement.classList.toggle("dark")
}

// CARRINHO
function toggleCart() {
  cartStore.cartOpen = !cartStore.cartOpen
}

// MENU LATERAL
const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

// ENTRAR
function loginUser() {
  menuOpen.value = false
  router.push("/login")
}

// CRIAR CONTA
function register() {
  menuOpen.value = false
  router.push("/register")
}

// DASHBOARD (ADMIN)
function goDashboard() {
  menuOpen.value = false
  router.push("/admin/dashboard")
}

// LOGOUT
function logout() {
  auth.logout()

  menuOpen.value = false

  router.push("/login")
}
</script>

<template>
  <div
    :class="darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100'"
    class="min-h-screen"
  >

    <!-- HEADER -->
    <header class="flex justify-between items-center p-4 bg-blue-600 text-white">

      <div class="flex items-center gap-3">

        <Button
          icon="pi pi-bars"
          class="p-button-text text-white"
          @click="toggleMenu"
        />

        <h1 class="text-xl font-bold">
          🛍️ DevStore
        </h1>

      </div>

      <div class="flex gap-3 items-center">

        <router-link to="/">
          <Button label="Home" />
        </router-link>

        <router-link to="/checkout">
          <Button label="Checkout" />
        </router-link>

        <!-- Apenas ADMIN -->
        <!--<router-link
          v-if="auth.user?.role === 'ADMIN'"
          to="/admin/products"
        >
          <Button
            label="Dashboard"
            icon="pi pi-chart-bar"
            severity="warning"
          />
        </router-link>-->

        <Button
          icon="pi pi-moon"
          @click="toggleDarkMode"
        />

        <Button
          icon="pi pi-shopping-cart"
          @click="toggleCart"
        />

      </div>

    </header>

    <!-- ROTAS -->
    <router-view />

    <!-- ================= MENU ================= -->

    <div
      v-if="menuOpen"
      class="fixed inset-0 bg-black/30 z-40"
      @click="toggleMenu"
    ></div>

    <div
      class="fixed top-0 left-0 w-64 h-full bg-white dark:bg-gray-800 shadow-xl z-50 transition-transform duration-300"
      :class="menuOpen ? 'translate-x-0' : '-translate-x-full'"
    >

      <div class="flex justify-between p-4 border-b">

        <h2 class="font-bold">
          Menu
        </h2>

        <Button
          icon="pi pi-times"
          @click="toggleMenu"
        />

      </div>

      <div class="p-4 flex flex-col gap-3">

        <p class="text-sm text-gray-500">
          {{
            auth.user
              ? `Logado como: ${auth.user.name} (${auth.user.role})`
              : "Não logado"
          }}
        </p>

        <!-- NÃO AUTENTICADO -->
        <template v-if="!auth.isAuthenticated">

          <Button
            label="Entrar"
            icon="pi pi-sign-in"
            @click="loginUser"
          />

          <Button
            label="Criar Conta"
            icon="pi pi-user-plus"
            severity="secondary"
            @click="register"
          />

        </template>

        <!-- AUTENTICADO -->
        <template v-else>

          <!-- Apenas ADMIN -->
          <Button
            v-if="auth.user?.role === 'ADMIN'"
            label="Dashboard"
            icon="pi pi-chart-bar"
            severity="warning"
            @click="goDashboard"
          />

          <Button
            label="Sair"
            icon="pi pi-sign-out"
            severity="danger"
            @click="logout"
          />

        </template>

      </div>

    </div>

    <!-- ================= CARRINHO ================= -->

    <div
      v-if="cartStore.cartOpen"
      class="fixed inset-0 bg-black/30 z-40"
      @click="toggleCart"
    ></div>

    <div
      class="fixed top-0 right-0 w-96 h-full bg-white dark:bg-gray-800 shadow-xl transition-all duration-300 z-50"
      :class="cartStore.cartOpen ? 'translate-x-0' : 'translate-x-full'"
    >

      <div class="flex justify-between p-4 border-b">

        <h2 class="font-bold text-lg">
          Carrinho
        </h2>

        <Button
          icon="pi pi-times"
          @click="toggleCart"
        />

      </div>

      <div
        v-if="cartStore.cart.items.length === 0"
        class="p-4 text-center text-gray-500"
      >
        🛒 Carrinho vazio
      </div>

      <div v-else>

        <div
          v-for="item in cartStore.cart.items"
          :key="item.product.id"
          class="p-4 border-b flex justify-between items-center"
        >

          <div>

            <strong>
              {{ item.product.name }}
            </strong>

            <p class="text-sm text-gray-500">
              Qtd: {{ item.quantity }}
            </p>

          </div>

        </div>

      </div>

      <div class="p-4 border-t font-bold flex justify-between">

        <span>Total</span>

        <span>
          {{
            new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL"
            }).format(cartStore.cart.getFinalPrice())
          }}
        </span>

      </div>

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