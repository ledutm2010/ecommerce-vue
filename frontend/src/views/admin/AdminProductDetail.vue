<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import Card from "primevue/card";
import Button from "primevue/button";
import Tag from "primevue/tag";
import Divider from "primevue/divider";

import { useProductStore } from "../../stores/productStore";

import type { Product } from "../../model/product.model";

const route = useRoute();
const router = useRouter();

const productStore = useProductStore();

const product = ref<Product | null>(null);
const loading = ref(true);

onMounted(async () => {

    try {

        product.value = await productStore.getProduct(
            route.params.id as string
        );

    } finally {

        loading.value = false;

    }

});

const formattedPrice = computed(() => {

    if (!product.value) return "";

    return new Intl.NumberFormat(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    ).format(product.value.price);

});

const stockSeverity = computed(() => {

    if (!product.value) return "secondary";

    if (product.value.stock === 0) return "danger";

    if (product.value.stock < 10) return "warning";

    return "success";

});

const stockLabel = computed(() => {

    if (!product.value) return "";

    if (product.value.stock === 0) {

        return "Sem estoque";

    }

    if (product.value.stock < 10) {

        return "Estoque baixo";

    }

    return "Disponível";

});

function back() {

    router.push("/admin/products");

}

function edit() {

    if (!product.value) return;

    router.push(
        `/admin/products/${product.value.id}/edit`
    );

}

async function remove() {

    if (!product.value) return;

    const confirmed = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (!confirmed) return;

    await productStore.deleteProduct(
        product.value.id
    );

    router.push("/admin/products");

}
</script>

<template>

<div class="max-w-5xl mx-auto">

    <Card
        v-if="loading"
        class="shadow"
    >

        <template #content>

            Carregando produto...

        </template>

    </Card>

    <Card
        v-else-if="product"
        class="shadow-lg"
    >

        <template #title>

            <div class="flex justify-between items-center">

                <div>

                    <h2 class="text-3xl font-bold">

                        {{ product.name }}

                    </h2>

                    <small class="text-gray-500">

                        ID: {{ product.id }}

                    </small>

                </div>

                <Tag
                    :value="stockLabel"
                    :severity="stockSeverity"
                />

            </div>

        </template>

        <template #content>

            <Divider />

            <div
                class="grid grid-cols-1 md:grid-cols-2 gap-6"
            >

                <div>

                    <p class="text-gray-500 mb-1">

                        Nome

                    </p>

                    <p class="font-semibold">

                        {{ product.name }}

                    </p>

                </div>

                <div>

                    <p class="text-gray-500 mb-1">

                        Categoria

                    </p>

                    <p class="font-semibold">

                        {{ product.category.name }}

                    </p>

                </div>

                <div>

                    <p class="text-gray-500 mb-1">

                        Preço

                    </p>

                    <p class="font-semibold text-xl">

                        {{ formattedPrice }}

                    </p>

                </div>

                <div>

                    <p class="text-gray-500 mb-1">

                        Estoque

                    </p>

                    <p class="font-semibold">

                        {{ product.stock }}

                        unidades

                    </p>

                </div>

            </div>

        </template>

        <template #footer>

            <div
                class="flex justify-end gap-3"
            >

                <Button
                    label="Voltar"
                    icon="pi pi-arrow-left"
                    severity="secondary"
                    @click="back"
                />

                <Button
                    label="Editar"
                    icon="pi pi-pencil"
                    severity="warning"
                    @click="edit"
                />

                <Button
                    label="Excluir"
                    icon="pi pi-trash"
                    severity="danger"
                    @click="remove"
                />

            </div>

        </template>

    </Card>

    <Card
        v-else
    >

        <template #content>

            Produto não encontrado.

        </template>

    </Card>

</div>

</template>