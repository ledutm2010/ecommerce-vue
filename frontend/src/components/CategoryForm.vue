<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Button from "primevue/button";

import { useCategoryStore } from "../stores/categoryStore";

const props = defineProps<{
    mode: "create" | "edit";
}>();

const router = useRouter();
const route = useRoute();

const categoryStore = useCategoryStore();

const id = computed(() => route.params.id as string);

const form = ref({

    name: ""

});

const loading = ref(false);

onMounted(async () => {

    if (props.mode === "edit") {

        loading.value = true;

        try {

            const category =
                await categoryStore.getCategory(id.value);

            form.value = {

                name: category.name

            };

        } finally {

            loading.value = false;

        }

    }

});

async function save() {

    if (!form.value.name.trim()) {

        alert("Informe o nome da categoria.");

        return;

    }

    if (props.mode === "create") {

        await categoryStore.createCategory({

            name: form.value.name

        });

    }

    else {

        await categoryStore.updateCategory(

            id.value,

            {

                name: form.value.name

            }

        );

    }

    router.push("/admin/categories");

}
</script>

<template>

<Card class="max-w-xl mx-auto">

    <template #title>

        {{ mode === "create"
            ? "Nova Categoria"
            : "Editar Categoria" }}

    </template>

    <template #content>

        <div
            v-if="loading"
            class="text-center py-4"
        >

            Carregando...

        </div>

        <div
            v-else
            class="flex flex-col gap-4"
        >

            <div>

                <label class="block mb-2">

                    Nome

                </label>

                <InputText

                    v-model="form.name"

                    class="w-full"

                />

            </div>

        </div>

    </template>

    <template #footer>

        <div class="flex justify-end gap-2">

            <Button

                label="Cancelar"

                severity="secondary"

                @click="router.back()"

            />

            <Button

                :label="mode === 'create'
                    ? 'Cadastrar'
                    : 'Salvar'"

                @click="save"

            />

        </div>

    </template>

</Card>

</template>