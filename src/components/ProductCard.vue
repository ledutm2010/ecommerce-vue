<script lang="ts">
import { defineComponent, PropType } from "vue"
import type { Product } from "../model/product.model"

// PrimeVue
import Card from "primevue/card"
import Button from "primevue/button"

export default defineComponent({
  name: "ProductCard",

  components: {
    Card,
    Button
  },

  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },

  emits: ["add-to-cart"],

  methods: {
    handleAdd() {
      this.$emit("add-to-cart", this.product)
    },

    getDiscountedPrice(): number {
      const discount = this.product.discount || 0
      return this.product.price * (1 - discount / 100)
    },

    formatPrice(value: number): string {
      return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      })
    }
  }
})
</script>

<template>
  <Card class="relative shadow-lg rounded-2xl p-3 hover:shadow-xl transition">

    <!-- BADGE DESCONTO -->
    <div
      v-if="product.discount > 0"
      class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-lg"
    >
      -{{ product.discount }}%
    </div>

    <!-- IMAGEM -->
    <template #header>
      <div class="h-32 bg-gray-100 flex items-center justify-center rounded-xl">
        <span class="text-4xl">📦</span>
      </div>
    </template>

    <!-- CONTEÚDO -->
    <template #content>
      <h3 class="font-semibold text-lg">
        {{ product.name }}
      </h3>

      <p class="text-sm text-gray-500">
        {{ product.category.name }}
      </p>

      <!-- PREÇO -->
      <div class="mt-2">

        <div v-if="product.discount > 0">
          <p class="text-sm line-through text-gray-400">
            {{ formatPrice(product.price) }}
          </p>

          <p class="text-xl font-bold text-green-600">
            {{ formatPrice(getDiscountedPrice()) }}
          </p>
        </div>

        <div v-else>
          <p class="text-xl font-bold text-green-600">
            {{ formatPrice(product.price) }}
          </p>
        </div>

      </div>
    </template>

    <!-- AÇÕES -->
    <template #footer>
      <div class="flex flex-col gap-2">

        <!-- ✅ CORRETO: botão com navegação -->
        <Button
          label="Ver detalhes"
          severity="secondary"
          class="w-full"
          as="router-link"
          :to="`/product/${product.id}`"
        />

        <!-- EXISTENTE -->
        <Button
          label="Adicionar"
          icon="pi pi-shopping-cart"
          class="w-full"
          @click="handleAdd"
        />

      </div>
    </template>

  </Card>
</template>