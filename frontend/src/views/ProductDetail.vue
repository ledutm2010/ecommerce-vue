<script setup lang="ts">
import { useRoute } from "vue-router"
import Card from "primevue/card"
import Button from "primevue/button"

const route = useRoute()
const id = route.params.id

</script>

<template>
  <div class="p-6 max-w-4xl mx-auto">

    <Card class="p-4 shadow-lg">

      <template #title>
        Produto #{{ id }}
      </template>

      <template #content>
        <p>Detalhes do produto aqui...</p>
      </template>

      <template #footer>
        <router-link to="/">
          <Button label="Voltar" />
        </router-link>
      </template>

    </Card>

  </div>
</template>