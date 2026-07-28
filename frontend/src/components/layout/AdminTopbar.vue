<script setup lang="ts">
import Avatar from "primevue/avatar";
import Button from "primevue/button";

import { useAuthStore } from "../../stores/authStore";

const auth = useAuthStore();
</script>

<template>

<header
    class="bg-white border-b h-16 flex items-center justify-between px-6 shadow-sm"
>

    <h1 class="text-xl font-bold">

        Painel Administrativo

    </h1>

    <div class="flex items-center gap-4">

        <Button

            icon="pi pi-bell"

            text

            rounded

        />

        <div class="flex items-center gap-3">

            <Avatar

                icon="pi pi-user"

                shape="circle"

            />

            <div>

                <div class="font-semibold">

                    {{ auth.user?.name }}

                </div>

                <small>

                    {{ auth.user?.role }}

                </small>

            </div>

        </div>

    </div>

</header>

</template>