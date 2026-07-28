<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

import Breadcrumb from "primevue/breadcrumb";
import Card from "primevue/card";
import Button from "primevue/button";

import type { Product } from "../../model/product.model";

import { useProductStore } from "../../stores/productStore";

const route = useRoute();
const router = useRouter();

const productStore = useProductStore();

const product = ref<Product | null>(null);

const loading = ref(true);

const items = [

    { label: "Admin" },

    { label: "Produtos" },

    { label: "Detalhes" }

];

onMounted(async () => {

    try {

        product.value = await productStore.getProduct(
            route.params.id as string
        );

    } finally {

        loading.value = false;

    }

});
</script>

<template>

<div class="p-6">

    <Breadcrumb
        :model="items"
        class="mb-4"
    />

    <h1 class="text-2xl font-bold mb-6">

        Detalhes do Produto

    </h1>

    <Card
        v-if="loading"
        class="shadow"
    >

        <template #content>

            Carregando...

        </template>

    </Card>

    <Card
        v-else-if="product"
        class="shadow"
    >

        <template #title>

            {{ product.name }}

        </template>

        <template #content>

            <div class="grid grid-cols-2 gap-6">

                <div>

                    <strong>ID</strong>

                    <p>{{ product.id }}</p>

                </div>

                <div>

                    <strong>Preço</strong>

                    <p>

                        R$ {{ Number(product.price).toFixed(2) }}

                    </p>

                </div>

                <div>

                    <strong>Estoque</strong>

                    <p>{{ product.stock }}</p>

                </div>

                <div>

                    <strong>Categoria</strong>

                    <p>{{ product.category.name }}</p>

                </div>

            </div>

        </template>

        <template #footer>

            <div class="flex justify-end gap-2">

                <Button
                    label="Voltar"
                    severity="secondary"
                    @click="router.push('/admin/products')"
                />

                <Button
                    label="Editar"
                    icon="pi pi-pencil"
                    @click="router.push(`/admin/products/${product.id}/edit`)"
                />

            </div>

        </template>

    </Card>

    <Card
        v-else
        class="shadow"
    >

        <template #content>

            Produto não encontrado.

        </template>

    </Card>

</div>

</template>