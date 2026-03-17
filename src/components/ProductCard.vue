<script lang="ts">
import { defineComponent, PropType } from "vue"
import type { Product } from "../model/product.model"

export default defineComponent({
  name: "ProductCard",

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
  <div class="card">

    <!-- BADGE DESCONTO -->
    <div v-if="product.discount > 0" class="badge">
      -{{ product.discount }}%
    </div>

    <!-- IMAGEM -->
    <div class="image">
      <span>📦</span>
    </div>

    <!-- INFO -->
    <div class="info">
      <h3>{{ product.name }}</h3>
      <p class="category">{{ product.category.name }}</p>

      <!-- PREÇO -->
      <div v-if="product.discount > 0">
        <p class="old">
          {{ formatPrice(product.price) }}
        </p>
        <p class="price">
          {{ formatPrice(getDiscountedPrice()) }}
        </p>
      </div>

      <div v-else>
        <p class="price">
          {{ formatPrice(product.price) }}
        </p>
      </div>
    </div>

    <!-- BOTÃO -->
    <button @click="handleAdd">
      🛒 Adicionar
    </button>

  </div>
</template>

<style scoped>
.card {
  width: 220px;
  border-radius: 12px;
  padding: 15px;
  background: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  position: relative;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #ff4d4d;
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
}

.image {
  height: 120px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  border-radius: 10px;
  margin-bottom: 10px;
}

.info h3 {
  margin: 0;
  font-size: 16px;
}

.category {
  font-size: 12px;
  color: gray;
}

.old {
  text-decoration: line-through;
  color: gray;
  font-size: 13px;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #2e7d32;
}

button {
  margin-top: 10px;
  width: 100%;
  padding: 8px;
  border: none;
  border-radius: 8px;
  background: #1976d2;
  color: white;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background: #125ea2;
}
</style>