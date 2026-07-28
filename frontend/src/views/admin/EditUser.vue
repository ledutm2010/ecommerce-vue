<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

import ProgressSpinner from "primevue/progressspinner";

import UserForm from "../../components/UserForm.vue";

import { useUserStore } from "../../stores/userStore";

const route = useRoute();

const userStore = useUserStore();

const loading = ref(true);

const user = ref();

onMounted(async () => {

    try {

        user.value = await userStore.getUser(
            route.params.id as string
        );

    } catch (error) {

        console.error(error);

    } finally {

        loading.value = false;

    }

});
</script>

<template>

<div class="p-6">

    <div
        v-if="loading"
        class="flex justify-center py-10"
    >

        <ProgressSpinner />

    </div>

    <UserForm

        v-else

        mode="edit"

        :user="user"

    />

</div>

</template>