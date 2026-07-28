<script setup lang="ts">
import { onMounted } from "vue";

import { useCategoryStore } from "../../stores/categoryStore";

import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";

const categoryStore = useCategoryStore();

onMounted(async () => {

    await categoryStore.loadCategories();

});

async function remove(id: string) {

    if (!confirm("Deseja excluir esta categoria?")) {
        return;
    }

    await categoryStore.deleteCategory(id);

}
</script>

<template>

<div class="p-6">

    <div class="flex justify-between items-center mb-4">

        <h1 class="text-2xl font-bold">

            Categorias

        </h1>

        <router-link to="/admin/categories/new">

            <Button

                label="Nova Categoria"

                icon="pi pi-plus"

            />

        </router-link>

    </div>

    <DataTable

        :value="categoryStore.categories"

        :loading="categoryStore.loading"

        paginator

        :rows="10"

        stripedRows

        responsiveLayout="scroll"

    >

        <Column

            field="id"

            header="ID"

        />

        <Column

            field="name"

            header="Nome"

        />

        <Column header="Ações">

            <template #body="{ data }">

                <div class="flex gap-2">

                    <router-link
                        :to="`/admin/categories/${data.id}/edit`"
                    >

                        <Button

                            icon="pi pi-pencil"

                            severity="warning"

                            rounded

                        />

                    </router-link>

                    <Button

                        icon="pi pi-trash"

                        severity="danger"

                        rounded

                        @click="remove(data.id)"

                    />

                </div>

            </template>

        </Column>

    </DataTable>

</div>

</template>