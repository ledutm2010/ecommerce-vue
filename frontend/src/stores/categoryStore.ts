import { defineStore } from "pinia";
import { ref, computed } from "vue";

import type { Category } from "../model/category.model";
import type { Page } from "../model/page.model";

import { categoryService } from "../services/CategoryService";

export const useCategoryStore = defineStore("category", () => {

    // ==========================================
    // Estado
    // ==========================================

    const categories = ref<Category[]>([]);
    const loading = ref(false);

    const page = ref(1);
    const size = ref(10);

    const total = ref(0);

    // ==========================================
    // Computed
    // ==========================================

    const totalCategories = computed(() => total.value);

    // ==========================================
    // Actions
    // ==========================================

    async function loadCategories() {

        loading.value = true;

        try {

            const response: Page<Category> =
                await categoryService.getAll(
                    page.value,
                    size.value
                );

            categories.value = response.data;
            page.value = response.page;
            size.value = response.size;

            // Enquanto o backend não retorna total
            total.value = response.data.length;

        } catch (error) {

            console.error("Erro ao carregar categorias:", error);
            throw error;

        } finally {

            loading.value = false;

        }

    }

    async function refresh() {

        await loadCategories();

    }

    async function getCategory(id: string): Promise<Category> {

        return await categoryService.getById(id);

    }

    async function createCategory(category: Omit<Category, "id">) {

        loading.value = true;

        try {

            await categoryService.create(category);
            await refresh();

        } finally {

            loading.value = false;

        }

    }

    async function updateCategory(
        id: string,
        category: Omit<Category, "id">
    ) {

        loading.value = true;

        try {

            await categoryService.update(id, category);
            await refresh();

        } finally {

            loading.value = false;

        }

    }

    async function deleteCategory(id: string) {

        loading.value = true;

        try {

            await categoryService.delete(id);
            await refresh();

        } finally {

            loading.value = false;

        }

    }

    async function changePage(newPage: number) {

        page.value = newPage;
        await loadCategories();

    }

    return {

        categories,
        loading,
        page,
        size,
        total,

        totalCategories,

        loadCategories,
        refresh,
        getCategory,
        createCategory,
        updateCategory,
        deleteCategory,
        changePage

    };

});