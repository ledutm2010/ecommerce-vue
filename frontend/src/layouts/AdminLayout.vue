<script setup lang="ts">
import { computed } from "vue";
import { useRoute, RouterLink } from "vue-router";

import Breadcrumb from "primevue/breadcrumb";

import AdminSidebar from "../components/layout/AdminSidebar.vue";
import AdminTopbar from "../components/layout/AdminTopbar.vue";

const route = useRoute();

const home = {
    icon: "pi pi-home",
    to: "/admin/dashboard"
};

const items = computed(() => {

    const breadcrumbs = [];

    // Dashboard
    breadcrumbs.push({
        label: "Dashboard",
        to: "/admin/dashboard"
    });

    // Produtos
    if (route.path.startsWith("/admin/products")) {

        breadcrumbs.push({
            label: "Produtos",
            to: "/admin/products"
        });

        if (route.path.endsWith("/new")) {

            breadcrumbs.push({
                label: "Novo Produto"
            });

        } else if (route.path.endsWith("/edit")) {

            breadcrumbs.push({
                label: "Editar Produto"
            });

        } else {

            const parts = route.path.split("/");

            if (parts.length === 4) {

                breadcrumbs.push({
                    label: "Detalhes"
                });

            }

        }

    }

    // Categorias
    else if (route.path.startsWith("/admin/categories")) {

        breadcrumbs.push({
            label: "Categorias",
            to: "/admin/categories"
        });

        if (route.path.endsWith("/new")) {

            breadcrumbs.push({
                label: "Nova Categoria"
            });

        } else if (route.path.endsWith("/edit")) {

            breadcrumbs.push({
                label: "Editar Categoria"
            });

        }

    }

    // Usuários
    else if (route.path.startsWith("/admin/users")) {

        breadcrumbs.push({
            label: "Usuários",
            to: "/admin/users"
        });

        if (route.path.endsWith("/new")) {

            breadcrumbs.push({
                label: "Novo Usuário"
            });

        } else if (route.path.endsWith("/edit")) {

            breadcrumbs.push({
                label: "Editar Usuário"
            });

        }

    }

    // Relatórios
    else if (route.path.startsWith("/admin/reports")) {

        breadcrumbs.push({
            label: "Relatórios"
        });

    }

    return breadcrumbs;

});
</script>

<template>

<div class="flex h-screen bg-surface-100">

    <AdminSidebar />

    <div class="flex-1 flex flex-col overflow-hidden">

        <AdminTopbar />

        <div class="px-6 pt-4">

            <Breadcrumb
                :home="home"
                :model="items"
                class="mb-4"
            >

                <template #item="{ item, props }">

                    <RouterLink
                        v-if="item.to"
                        :to="item.to"
                        v-bind="props.action"
                        class="text-primary font-medium"
                    >
                        {{ item.label }}
                    </RouterLink>

                    <span
                        v-else
                        v-bind="props.action"
                    >
                        {{ item.label }}
                    </span>

                </template>

            </Breadcrumb>

        </div>

        <main class="flex-1 overflow-auto p-6">

            <RouterView />

        </main>

    </div>

</div>

</template>