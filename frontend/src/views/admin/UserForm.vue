<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { useRouter } from "vue-router";

import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import Dropdown from "primevue/dropdown";
import Button from "primevue/button";

import { useUserStore } from "../stores/userStore";

const props = defineProps<{

    mode: "create" | "edit";

    user?: {

        id: string;

        name: string;

        email: string;

        role: "ADMIN" | "USER";

    };

}>();

const router = useRouter();

const userStore = useUserStore();

const loading = ref(false);

const name = ref("");

const email = ref("");

const password = ref("");

const role = ref<"ADMIN" | "USER">("USER");

watch(

    () => props.user,

    (value) => {

        if (!value) return;

        name.value = value.name;

        email.value = value.email;

        role.value = value.role;

    },

    {

        immediate: true

    }

);

const roles = computed(() => [

    {

        label: "Administrador",

        value: "ADMIN"

    },

    {

        label: "Usuário",

        value: "USER"

    }

]);

async function save() {

    loading.value = true;

    try {

        if (props.mode === "create") {

            await userStore.createUser({

                name: name.value,

                email: email.value,

                password: password.value

            });

        }

        else if (props.user) {

            await userStore.updateUser(

                props.user.id,

                {

                    name: name.value,

                    email: email.value,

                    role: role.value

                }

            );

        }

        router.push("/admin/users");

    }

    finally {

        loading.value = false;

    }

}
</script>

<template>

<Card>

    <template #title>

        {{ mode === "create"
            ? "Novo Usuário"
            : "Editar Usuário" }}

    </template>

    <template #content>

        <div class="grid gap-5">

            <div>

                <label class="font-semibold">

                    Nome

                </label>

                <InputText

                    v-model="name"

                    class="w-full"

                />

            </div>

            <div>

                <label class="font-semibold">

                    E-mail

                </label>

                <InputText

                    v-model="email"

                    class="w-full"

                />

            </div>

            <div
                v-if="mode === 'create'"
            >

                <label class="font-semibold">

                    Senha

                </label>

                <Password

                    v-model="password"

                    toggleMask

                    :feedback="false"

                    class="w-full"

                    inputClass="w-full"

                />

            </div>

            <div
                v-if="mode === 'edit'"
            >

                <label class="font-semibold">

                    Perfil

                </label>

                <Dropdown

                    v-model="role"

                    :options="roles"

                    optionLabel="label"

                    optionValue="value"

                    class="w-full"

                />

            </div>

            <div class="flex gap-3 justify-end">

                <Button

                    label="Cancelar"

                    severity="secondary"

                    outlined

                    @click="$router.back()"

                />

                <Button

                    :label="

                        mode === 'create'

                            ? 'Cadastrar'

                            : 'Salvar'

                    "

                    :loading="loading"

                    @click="save"

                />

            </div>

        </div>

    </template>

</Card>

</template>