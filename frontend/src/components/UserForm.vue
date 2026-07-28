<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import Dropdown from "primevue/dropdown";
import Button from "primevue/button";

import { useUserStore } from "../stores/userStore";

const props = defineProps<{
    mode: "create" | "edit";
}>();

const router = useRouter();
const route = useRoute();

const userStore = useUserStore();

const id = computed(() => route.params.id as string);

const loading = ref(false);

const roles = [
    {
        label: "Administrador",
        value: "ADMIN"
    },
    {
        label: "Usuário",
        value: "USER"
    }
];

const form = ref({

    name: "",

    email: "",

    password: "",

    role: "USER"

});

onMounted(async () => {

    if (props.mode === "edit") {

        loading.value = true;

        try {

            const user =
                await userStore.getUser(id.value);

            form.value = {

                name: user.name,

                email: user.email,

                password: "",

                role: user.role

            };

        }

        finally {

            loading.value = false;

        }

    }

});

async function save() {

    if (
        !form.value.name.trim() ||
        !form.value.email.trim()
    ) {

        alert("Preencha todos os campos.");

        return;

    }

    if (props.mode === "create") {

        if (!form.value.password.trim()) {

            alert("Informe a senha.");

            return;

        }

        await userStore.createUser({

            name: form.value.name,

            email: form.value.email,

            password: form.value.password

        });

    }

    else {

        await userStore.updateUser(

            id.value,

            {

                name: form.value.name,

                email: form.value.email,

                role: form.value.role as "ADMIN" | "USER"

            }

        );

    }

    router.push("/admin/users");

}

function cancel() {

    router.back();

}
</script>

<template>

<Card class="max-w-xl mx-auto">

    <template #title>

        {{ mode === "create"
            ? "Novo Usuário"
            : "Editar Usuário" }}

    </template>

    <template #content>

        <div
            v-if="loading"
            class="text-center py-5"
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

            <div>

                <label class="block mb-2">

                    E-mail

                </label>

                <InputText

                    v-model="form.email"

                    class="w-full"

                />

            </div>

            <div v-if="mode === 'create'">

                <label class="block mb-2">

                    Senha

                </label>

                <Password

                    v-model="form.password"

                    toggleMask

                    :feedback="false"

                    class="w-full"

                />

            </div>

            <div v-if="mode === 'edit'">

                <label class="block mb-2">

                    Perfil

                </label>

                <Dropdown

                    v-model="form.role"

                    :options="roles"

                    optionLabel="label"

                    optionValue="value"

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