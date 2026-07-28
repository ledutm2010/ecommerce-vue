import { defineStore } from "pinia";
import { computed, ref } from "vue";

import { api } from "../api/api";

export interface AuthUser {

    id: string;

    name: string;

    email: string;

    role: "ADMIN" | "USER";

}

interface LoginResponse {

    token: string;

    user: AuthUser;

}

export const useAuthStore = defineStore("auth", () => {

    // ======================================
    // Estado
    // ======================================

    const token = ref<string | null>(
        localStorage.getItem("token")
    );

    const user = ref<AuthUser | null>(

        localStorage.getItem("user")
            ? JSON.parse(localStorage.getItem("user")!)
            : null

    );

    const loading = ref(false);

    // ======================================
    // Getters
    // ======================================

    const isAuthenticated = computed(() => !!token.value);

    const isAdmin = computed(
        () => user.value?.role === "ADMIN"
    );

    // ======================================
    // Login
    // ======================================

    async function login(

        email: string,

        password: string

    ) {

        loading.value = true;

        try {

            const response =
                await api.post<LoginResponse>(
                    "/login",
                    {
                        email,
                        password
                    }
                );

            token.value = response.data.token;

            user.value = response.data.user;

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

        }

        finally {

            loading.value = false;

        }

    }

    // ======================================
    // Cadastro
    // ======================================

    async function register(

        name: string,

        email: string,

        password: string

    ) {

        loading.value = true;

        try {

            await api.post(
                "/users",
                {
                    name,
                    email,
                    password
                }
            );

            // Login automático

            await login(
                email,
                password
            );

        }

        finally {

            loading.value = false;

        }

    }

    // ======================================
    // Logout
    // ======================================

    function logout() {

        token.value = null;

        user.value = null;

        localStorage.removeItem("token");

        localStorage.removeItem("user");

    }

    // ======================================
    // Restaurar Sessão
    // ======================================

    function restoreSession() {

        const savedToken =
            localStorage.getItem("token");

        const savedUser =
            localStorage.getItem("user");

        if (
            savedToken &&
            savedUser
        ) {

            token.value = savedToken;

            user.value =
                JSON.parse(savedUser);

        }

    }

    return {

        token,

        user,

        loading,

        isAuthenticated,

        isAdmin,

        login,

        register,

        logout,

        restoreSession

    };

});