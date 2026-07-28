<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";

import Card from "primevue/card";

import { useProductStore } from "../../stores/productStore";
import { useCategoryStore } from "../../stores/categoryStore";
import { useUserStore } from "../../stores/userStore";

const router = useRouter();

const productStore = useProductStore();
const categoryStore = useCategoryStore();
const userStore = useUserStore();

onMounted(async () => {

    await Promise.all([

        productStore.loadProducts(),

        categoryStore.loadCategories(),

        userStore.loadUsers()

    ]);

});

const totalProducts = computed(() => productStore.products.length);

const totalCategories = computed(() => categoryStore.categories.length);

const totalUsers = computed(() => userStore.users.length);

const totalStock = computed(() =>

    productStore.products.reduce(

        (total, product) => total + product.stock,

        0

    )

);

function goToProducts() {

    router.push({ name: "admin-products" });

}

function goToCategories() {

    router.push({ name: "admin-categories" });

}

function goToUsers() {

    router.push({ name: "admin-users" });

}
</script>

<template>

<div>

    <h2 class="text-3xl font-bold mb-6">

        Dashboard

    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <Card
            class="cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200"
            @click="goToProducts"
        >

            <template #content>

                <div class="flex justify-between items-center">

                    <div>

                        <div class="text-gray-500">

                            Produtos

                        </div>

                        <div class="text-3xl font-bold mt-2">

                            {{ totalProducts }}

                        </div>

                    </div>

                    <i
                        class="pi pi-box text-5xl"
                        style="color:#3B82F6"
                    />

                </div>

            </template>

        </Card>

        <Card
            class="cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200"
            @click="goToCategories"
        >

            <template #content>

                <div class="flex justify-between items-center">

                    <div>

                        <div class="text-gray-500">

                            Categorias

                        </div>

                        <div class="text-3xl font-bold mt-2">

                            {{ totalCategories }}

                        </div>

                    </div>

                    <i
                        class="pi pi-tags text-5xl"
                        style="color:#22C55E"
                    />

                </div>

            </template>

        </Card>

        <Card
            class="cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200"
            @click="goToUsers"
        >

            <template #content>

                <div class="flex justify-between items-center">

                    <div>

                        <div class="text-gray-500">

                            Usuários

                        </div>

                        <div class="text-3xl font-bold mt-2">

                            {{ totalUsers }}

                        </div>

                    </div>

                    <i
                        class="pi pi-users text-5xl"
                        style="color:#F59E0B"
                    />

                </div>

            </template>

        </Card>

        <Card
            class="cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200"
            @click="goToProducts"
        >

            <template #content>

                <div class="flex justify-between items-center">

                    <div>

                        <div class="text-gray-500">

                            Estoque

                        </div>

                        <div class="text-3xl font-bold mt-2">

                            {{ totalStock }}

                        </div>

                    </div>

                    <i
                        class="pi pi-shopping-cart text-5xl"
                        style="color:#EF4444"
                    />

                </div>

            </template>

        </Card>

    </div>

</div>

</template>