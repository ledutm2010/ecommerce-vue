<script setup lang="ts">
import Button from "primevue/button";

import { useRouter } from "vue-router";
import { useAuthStore } from "../../stores/authStore";

const router = useRouter();
const auth = useAuthStore();

const menu = [

    {
        icon: "pi pi-home",
        label: "Dashboard",
        to: "/admin/dashboard"
    },

    {
        icon: "pi pi-box",
        label: "Produtos",
        to: "/admin/products"
    },

    {
        icon: "pi pi-tags",
        label: "Categorias",
        to: "/admin/categories"
    },

    {
        icon: "pi pi-users",
        label: "Usuários",
        to: "/admin/users"
    },

    {
        icon: "pi pi-chart-bar",
        label: "Relatórios",
        to: "/admin/reports"
    },

    {
        icon: "pi pi-cog",
        label: "Configurações",
        to: "/admin/settings"
    }

];

function logout() {

    auth.logout();

    router.push("/login");

}
</script>

<template>

<aside
    class="w-72 bg-surface-900 text-white flex flex-col"
>

    <div class="p-5 border-b border-surface-700">

        <h2 class="text-2xl font-bold">

            Ecommerce

        </h2>

        <small class="text-gray-400">

            Painel Administrativo

        </small>

    </div>

    <nav class="flex-1 p-3">

        <RouterLink

            v-for="item in menu"

            :key="item.to"

            :to="item.to"

            class="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-800 transition-all mb-2"

        >

            <i :class="item.icon"></i>

            <span>

                {{ item.label }}

            </span>

        </RouterLink>

    </nav>

    <div class="p-4 border-t border-surface-700">

        <Button

            icon="pi pi-sign-out"

            label="Sair"

            severity="danger"

            class="w-full"

            @click="logout"

        />

    </div>

</aside>

</template>