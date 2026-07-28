<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

import ProgressSpinner from "primevue/progressspinner";

import ProductForm from "../../components/ProductForm.vue";

import { useProductStore } from "../../stores/productStore";

import type { Product } from "../../model/product.model";

const route = useRoute();

const productStore = useProductStore();

const product = ref<Product>();

const loading = ref(true);

onMounted(async () => {

    try {

        product.value = await productStore.getProduct(
            route.params.id as string
        );

    } catch (error) {

        console.error(error);

    } finally {

        loading.value = false;

    }

});
</script>

<template>

<div class="p-6">

    <div

        v-if="loading"

        class="flex justify-center mt-10"

    >

        <ProgressSpinner />

    </div>

    <ProductForm

        v-else

        mode="edit"

        :product="product!"

    />

</div>

</template>