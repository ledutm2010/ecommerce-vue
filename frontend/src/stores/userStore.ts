import { defineStore } from "pinia";
import { ref, computed } from "vue";

import type { User } from "../services/UserService";

import { userService } from "../services/UserService";

export const useUserStore = defineStore("user", () => {

    // ==========================
    // Estado
    // ==========================

    const users = ref<User[]>([]);

    const loading = ref(false);

    const page = ref(1);

    const size = ref(10);

    const total = ref(0);

    // ==========================
    // Computed
    // ==========================

    const totalUsers = computed(() => users.value.length);

    // ==========================
    // Actions
    // ==========================

    async function loadUsers() {

        loading.value = true;

        try {

            const response =
                await userService.getAll(
                    page.value,
                    size.value
                );

            users.value = response.data;

            page.value = response.page;

            size.value = response.size;

            total.value = response.data.length;

        }

        finally {

            loading.value = false;

        }

    }

    async function getUser(id: string) {

        return await userService.getById(id);

    }

    async function createUser(data: {

        name: string;

        email: string;

        password: string;

    }) {

        await userService.create(data);

        await loadUsers();

    }

    async function updateUser(

        id: string,

        data: {

            name: string;

            email: string;

            role: "ADMIN" | "USER";

        }

    ) {

        await userService.update(
            id,
            data
        );

        await loadUsers();

    }

    async function deleteUser(id: string) {

        await userService.delete(id);

        await loadUsers();

    }

    return {

        users,

        loading,

        page,

        size,

        total,

        totalUsers,

        loadUsers,

        getUser,

        createUser,

        updateUser,

        deleteUser

    };

});