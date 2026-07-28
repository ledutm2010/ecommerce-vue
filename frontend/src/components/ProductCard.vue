<script setup lang="ts">
import type { Product } from "../model/product.model"

import Card from "primevue/card"
import Button from "primevue/button"

const props = defineProps<{
    product: Product
}>()

const emit = defineEmits<{
    (e: "add-to-cart", product: Product): void
}>()

function addToCart() {
    emit("add-to-cart", props.product)
}

function formatCurrency(value: number): string {

    return new Intl.NumberFormat(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    ).format(value)

}
</script>

<template>

<Card class="shadow-lg h-full">

    <template #header>

        <div
            class="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center"
        >

            <i
                class="pi pi-box text-6xl text-gray-400"
            />

        </div>

    </template>

    <template #title>

        {{ product.name }}

    </template>

    <template #subtitle>

        Categoria

    </template>

    <template #content>

        <div class="space-y-2">

            <div class="text-xl font-bold text-green-600">

                {{ formatCurrency(product.price) }}

            </div>

            <div class="text-gray-500">

                Estoque:
                <strong>

                    {{ product.stock }}

                </strong>

            </div>

        </div>

    </template>

    <template #footer>

        <Button

            label="Adicionar"

            icon="pi pi-shopping-cart"

            class="w-full"

            @click="addToCart"

        />

    </template>

</Card>

</template>