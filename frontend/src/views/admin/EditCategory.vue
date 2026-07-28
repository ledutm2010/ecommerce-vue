<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

import ProgressSpinner from "primevue/progressspinner";

import CategoryForm from "../../components/CategoryForm.vue";

import { useCategoryStore } from "../../stores/categoryStore";

import type { Category } from "../../model/category.model";

const route = useRoute();

const categoryStore = useCategoryStore();

const category = ref<Category>();

const loading = ref(true);

onMounted(async () => {

    try {

        category.value =
            await categoryStore.getCategory(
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
        class="flex justify-center py-10"
    >

        <ProgressSpinner />

    </div>

    <CategoryForm

        v-else

        mode="edit"

        :category="category!"

    />

</div>

</template>