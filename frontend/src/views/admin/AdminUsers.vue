<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";
import Card from "primevue/card";
import Tag from "primevue/tag";
import InputText from "primevue/inputtext";
import Toolbar from "primevue/toolbar";
import Dropdown from "primevue/dropdown";

import { useToast } from "primevue/usetoast";
import { useConfirm } from "primevue/useconfirm";

import { useUserStore } from "../../stores/userStore";

const router = useRouter();

const toast = useToast();

const confirm = useConfirm();

const userStore = useUserStore();

const search = ref("");

const selectedRole = ref("");

const roleOptions = [

    {
        label: "Todos",
        value: ""
    },

    {
        label: "Administradores",
        value: "ADMIN"
    },

    {
        label: "Usuários",
        value: "USER"
    }

];

onMounted(async () => {

    await userStore.loadUsers();

});

const filteredUsers = computed(() => {

    const text = search.value.toLowerCase().trim();

    return userStore.users.filter(user => {

        const matchesSearch =

            user.name.toLowerCase().includes(text) ||

            user.email.toLowerCase().includes(text);

        const matchesRole =

            !selectedRole.value ||

            user.role === selectedRole.value;

        return matchesSearch && matchesRole;

    });

});

function clearFilters() {

    search.value = "";

    selectedRole.value = "";

}

function createUser() {

    router.push("/admin/users/new");

}

function editUser(id: string) {

    router.push(`/admin/users/${id}/edit`);

}

function removeUser(id: string) {

    confirm.require({

        header: "Excluir usuário",

        message: "Deseja realmente excluir este usuário?",

        icon: "pi pi-exclamation-triangle",

        acceptLabel: "Excluir",

        rejectLabel: "Cancelar",

        acceptClass: "p-button-danger",

        accept: async () => {

            try {

                await userStore.deleteUser(id);

                toast.add({

                    severity: "success",

                    summary: "Sucesso",

                    detail: "Usuário excluído com sucesso.",

                    life: 3000

                });

            }

            catch (error: any) {

                toast.add({

                    severity: "error",

                    summary: "Erro",

                    detail:

                        error?.response?.data?.message ??

                        "Não foi possível excluir o usuário.",

                    life: 3000

                });

            }

        }

    });

}
</script>

<template>

<Card class="shadow-lg">

    <template #title>

        Usuários

    </template>

    <template #content>

        <Toolbar class="mb-4">

            <template #start>

                <div class="flex gap-2">

                    <Button

                        icon="pi pi-plus"

                        label="Novo Usuário"

                        @click="createUser"

                    />

                    <Button

                        icon="pi pi-filter-slash"

                        label="Limpar"

                        severity="secondary"

                        outlined

                        @click="clearFilters"

                    />

                </div>

            </template>

            <template #end>

                <div class="flex gap-3">

                    <Dropdown

                        v-model="selectedRole"

                        :options="roleOptions"

                        optionLabel="label"

                        optionValue="value"

                        placeholder="Perfil"

                        class="w-48"

                    />

                    <InputText

                        v-model="search"

                        placeholder="Pesquisar..."

                    />

                </div>

            </template>

        </Toolbar>

        <div class="mb-3 flex justify-between items-center">

            <span class="font-semibold">

                Total de usuários:
                <strong>{{ filteredUsers.length }}</strong>

            </span>

        </div>

        <DataTable

            :value="filteredUsers"

            :loading="userStore.loading"

            paginator

            :rows="10"

            stripedRows

            responsiveLayout="scroll"

            dataKey="id"

            emptyMessage="Nenhum usuário encontrado."

        >

            <Column

                field="name"

                header="Nome"

                sortable

            />

            <Column

                field="email"

                header="E-mail"

                sortable

            />

            <Column

                field="role"

                header="Perfil"

                sortable

            >

                <template #body="{ data }">

                    <Tag

                        :value="data.role"

                        :severity="

                            data.role === 'ADMIN'

                                ? 'danger'

                                : 'info'

                        "

                    />

                </template>

            </Column>

            <Column

                header="Ações"

                style="width:170px"

            >

                <template #body="{ data }">

                    <div class="flex gap-2">

                        <Button

                            icon="pi pi-pencil"

                            severity="warning"

                            rounded

                            outlined

                            @click="editUser(data.id)"

                        />

                        <Button

                            icon="pi pi-trash"

                            severity="danger"

                            rounded

                            outlined

                            @click="removeUser(data.id)"

                        />

                    </div>

                </template>

            </Column>

        </DataTable>

    </template>

</Card>

</template>