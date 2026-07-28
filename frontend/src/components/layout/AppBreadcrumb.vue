<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import Breadcrumb from "primevue/breadcrumb";

const route = useRoute();
const router = useRouter();

const home = {
    icon: "pi pi-home",
    command: () => router.push("/admin/dashboard")
};

const items = computed(() => {

    return route.matched
        .filter(record => record.meta?.breadcrumb)
        .map(record => ({

            label: record.meta.breadcrumb as string,

            command: () => {

                if (record.name) {

                    router.push({
                        name: record.name as string,
                        params: route.params
                    });

                }

            }

        }));

});
</script>

<template>

    <Breadcrumb
        :home="home"
        :model="items"
        class="mb-6"
    />

</template>