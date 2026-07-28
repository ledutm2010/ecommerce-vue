<script setup lang="ts">
import { onMounted } from "vue";

import { useProductStore } from "../../stores/productStore";

import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";

const productStore = useProductStore();

onMounted(async () => {

    await productStore.loadProducts();

});

async function remove(id: string) {

    if (!confirm("Deseja excluir este produto?")) {
        return;
    }

    await productStore.deleteProduct(id);

}

function formatCurrency(value: number) {

    return new Intl.NumberFormat("pt-BR", {

        style: "currency",

        currency: "BRL"

    }).format(value);

}
</script>

<template>

<div class="p-6">

    <div class="flex justify-between items-center mb-5">

        <h1 class="text-2xl font-bold">

            Produtos

        </h1>

        <RouterLink to="/admin/products/new">

            <Button
                label="Novo Produto"
                icon="pi pi-plus"
            />

        </RouterLink>

    </div>

    <DataTable
        :value="productStore.products"
        :loading="productStore.loading"
        paginator
        :rows="10"
        stripedRows
        removableSort
        responsiveLayout="scroll"
        class="shadow rounded"
    >

        <Column
            field="id"
            header="ID"
            sortable
        />

        <Column
            field="name"
            header="Nome"
            sortable
        />

        <Column
            header="Preço"
            sortable
            field="price"
        >

            <template #body="{ data }">

                {{ formatCurrency(data.price) }}

            </template>

        </Column>

        <Column
            field="stock"
            header="Estoque"
            sortable
        />

        <Column
            header="Categoria"
        >

            <template #body="{ data }">

                {{ data.category?.name }}

            </template>

        </Column>

        <Column
            header="Ações"
            style="width:220px"
        >

            <template #body="{ data }">

                <div class="flex justify-center gap-2">

                    <!-- Visualizar -->

                    <RouterLink
                        :to="`/admin/products/${data.id}`"
                    >

                        <Button
                            icon="pi pi-eye"
                            severity="info"
                            rounded
                            v-tooltip.top="'Visualizar'"
                        />

                    </RouterLink>

                    <!-- Editar -->

                    <RouterLink
                        :to="`/admin/products/${data.id}/edit`"
                    >

                        <Button
                            icon="pi pi-pencil"
                            severity="warning"
                            rounded
                            v-tooltip.top="'Editar'"
                        />

                    </RouterLink>

                    <!-- Excluir -->

                    <Button
                        icon="pi pi-trash"
                        severity="danger"
                        rounded
                        v-tooltip.top="'Excluir'"
                        @click="remove(data.id)"
                    />

                </div>

            </template>

        </Column>

    </DataTable>

</div>

</template>