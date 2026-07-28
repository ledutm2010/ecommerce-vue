<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

import InputText from "primevue/inputtext";
import InputNumber from "primevue/inputnumber";
import Dropdown from "primevue/dropdown";
import Button from "primevue/button";
import Card from "primevue/card";

import { useProductStore } from "../stores/productStore";
import { useCategoryStore } from "../stores/categoryStore";

import type { Category } from "../model/category.model";
import type { Product } from "../model/product.model";

const props = defineProps<{

    mode: "create" | "edit";

    product?: Product;

}>();

const router = useRouter();

const productStore = useProductStore();

const categoryStore = useCategoryStore();

const form = ref({

    name: "",

    price: 0,

    stock: 0,

    category: null as Category | null

});

onMounted(async () => {

    await categoryStore.loadCategories();

    if (

        props.mode === "edit" &&

        props.product

    ) {

        form.value = {

            name: props.product.name,

            price: props.product.price,

            stock: props.product.stock,

            category: props.product.category

        };

    }

});

async function save() {

    if (!form.value.category) {

        return;

    }

    if (props.mode === "create") {

        await productStore.createProduct({

            name: form.value.name,

            price: form.value.price,

            stock: form.value.stock,

            category: form.value.category

        });

    } else {

        await productStore.updateProduct(

            props.product!.id,

            {

                name: form.value.name,

                price: form.value.price,

                stock: form.value.stock,

                category: form.value.category

            }

        );

    }

    router.push("/admin/products");

}

function cancel() {

    router.back();

}
</script>

<template>

<Card class="max-w-2xl mx-auto">

    <template #title>

        {{ mode === "create"
            ? "Novo Produto"
            : "Editar Produto" }}

    </template>

    <template #content>

        <div class="flex flex-col gap-4">

            <div>

                <label class="block mb-2">

                    Nome

                </label>

                <InputText

                    v-model="form.name"

                    class="w-full"

                />

            </div>

            <div>

                <label class="block mb-2">

                    Preço

                </label>

                <InputNumber

                    v-model="form.price"

                    mode="currency"

                    currency="BRL"

                    locale="pt-BR"

                    class="w-full"

                />

            </div>

            <div>

                <label class="block mb-2">

                    Estoque

                </label>

                <InputNumber

                    v-model="form.stock"

                    class="w-full"

                />

            </div>

            <div>

                <label class="block mb-2">

                    Categoria

                </label>

                <Dropdown

                    v-model="form.category"

                    :options="categoryStore.categories"

                    optionLabel="name"

                    placeholder="Selecione uma categoria"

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

                @click="cancel"

            />

            <Button

                :label="mode === 'create'
                    ? 'Cadastrar'
                    : 'Salvar'"

                icon="pi pi-check"

                @click="save"

            />

        </div>

    </template>

</Card>

</template>