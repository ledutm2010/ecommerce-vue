import { defineStore } from "pinia";
import { ref, computed } from "vue";

import type { Product } from "../model/product.model";
import type { Page } from "../model/page.model";

import { productService } from "../services/ProductService";

export const useProductStore = defineStore("product", () => {

    // ==========================================
    // Estado
    // ==========================================

    const products = ref<Product[]>([]);
    const loading = ref(false);

    const page = ref(1);
    const size = ref(10);

    const total = ref(0);

    // ==========================================
    // Computed
    // ==========================================

    const totalProducts = computed(() => total.value);

    // ==========================================
    // Actions
    // ==========================================

    async function loadProducts() {

        loading.value = true;

        try {

            const response: Page<Product> =
                await productService.getAll(
                    page.value,
                    size.value
                );

            products.value = response.data;
            page.value = response.page;
            size.value = response.size;

            // Enquanto o backend não retorna total
            total.value = response.data.length;

        } catch (error) {

            console.error("Erro ao carregar produtos:", error);
            throw error;

        } finally {

            loading.value = false;

        }

    }

    async function refresh() {

        await loadProducts();

    }

    async function getProduct(id: string) {

        return await productService.getById(id);

    }

    async function createProduct(product: Omit<Product, "id">) {

        loading.value = true;

        try {

            await productService.create(product);
            await refresh();

        } finally {

            loading.value = false;

        }

    }

    async function updateProduct(
        id: string,
        product: Omit<Product, "id">
    ) {

        loading.value = true;

        try {

            await productService.update(id, product);
            await refresh();

        } finally {

            loading.value = false;

        }

    }

    async function deleteProduct(id: string) {

        loading.value = true;

        try {

            await productService.delete(id);
            await refresh();

        } finally {

            loading.value = false;

        }

    }

    async function changePage(newPage: number) {

        page.value = newPage;
        await loadProducts();

    }

    return {

        products,
        loading,
        page,
        size,
        total,

        totalProducts,

        loadProducts,
        refresh,
        getProduct,
        createProduct,
        updateProduct,
        deleteProduct,
        changePage

    };

});