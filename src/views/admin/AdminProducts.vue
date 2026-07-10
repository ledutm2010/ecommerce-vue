<script setup lang="ts">
import DataTable from "primevue/datatable"
import Column from "primevue/column"
import Breadcrumb from "primevue/breadcrumb"

const items = [
  { label: "Admin" },
  { label: "Produtos" }
]

const products = [
  { id: 1, name: "TV", price: 2500 },
  { id: 2, name: "Notebook", price: 3500 }
]
</script>

<template>
  <div>

    <Breadcrumb :model="items" class="mb-4" />

    <h1 class="text-2xl font-bold mb-4">Produtos</h1>

    <DataTable :value="products">
      <Column field="id" header="ID" />
      <Column field="name" header="Nome" />
      <Column field="price" header="Preço" />
    </DataTable>

  </div>
</template>