<script setup lang="ts">
import Card from "primevue/card";
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps<{

    title: string;

    value: string | number;

    icon: string;

    color?: string;

    to?: string;

}>();

function navigate() {

    if (props.to) {

        router.push(props.to);

    }

}
</script>

<template>

<Card
    class="shadow-md cursor-pointer hover:shadow-xl transition-all"
    @click="navigate"
>

    <template #content>

        <div class="flex justify-between items-center">

            <div>

                <div class="text-gray-500">

                    {{ title }}

                </div>

                <div class="text-3xl font-bold mt-2">

                    {{ value }}

                </div>

            </div>

            <i

                :class="icon"

                class="text-5xl"

                :style="{ color }"

            />

        </div>

    </template>

</Card>

</template>