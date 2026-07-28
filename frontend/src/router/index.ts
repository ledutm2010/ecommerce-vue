import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/authStore";

const routes = [
    {
        path: "/",
        component: () => import("../layouts/ConsumerLayout.vue"),
        children: [
            {
                path: "",
                name: "home",
                component: () => import("../views/Home.vue"),
                meta: {
                    breadcrumb: "Home"
                }
            },
            {
                path: "product/:id",
                name: "product",
                component: () => import("../views/ProductDetail.vue"),
                meta: {
                    breadcrumb: "Produto"
                }
            },
            {
                path: "login",
                name: "login",
                component: () => import("../views/Login.vue"),
                meta: {
                    breadcrumb: "Login"
                }
            },
            {
                path: "register",
                name: "register",
                component: () => import("../views/Register.vue"),
                meta: {
                    breadcrumb: "Criar Conta"
                }
            },
            {
                path: "checkout",
                name: "checkout",
                component: () => import("../views/Checkout.vue"),
                meta: {
                    requiresAuth: true,
                    breadcrumb: "Checkout"
                }
            }
        ]
    },

    {
        path: "/admin",
        component: () => import("../layouts/AdminLayout.vue"),
        meta: {
            requiresAuth: true,
            requiresAdmin: true,
            breadcrumb: "Admin"
        },
        children: [

            {
                path: "",
                redirect: {
                    name: "admin-dashboard"
                }
            },

            {
                path: "dashboard",
                name: "admin-dashboard",
                component: () => import("../views/admin/Dashboard.vue"),
                meta: {
                    breadcrumb: "Dashboard"
                }
            },

            // =======================
            // Produtos
            // =======================

            {
                path: "products",
                name: "admin-products",
                component: () => import("../views/admin/AdminProducts.vue"),
                meta: {
                    breadcrumb: "Produtos"
                }
            },

            {
                path: "products/new",
                name: "new-product",
                component: () => import("../views/admin/NewProduct.vue"),
                meta: {
                    breadcrumb: "Novo Produto"
                }
            },

            {
                path: "products/:id",
                name: "admin-product-detail",
                component: () =>
                    import("../views/admin/AdminProductDetail.vue"),
                meta: {
                    breadcrumb: "Detalhes"
                }
            },

            {
                path: "products/:id/edit",
                name: "edit-product",
                component: () => import("../views/admin/EditProduct.vue"),
                meta: {
                    breadcrumb: "Editar Produto"
                }
            },

            // =======================
            // Categorias
            // =======================

            {
                path: "categories",
                name: "admin-categories",
                component: () => import("../views/admin/AdminCategories.vue"),
                meta: {
                    breadcrumb: "Categorias"
                }
            },

            {
                path: "categories/new",
                name: "new-category",
                component: () => import("../views/admin/CreateCategory.vue"),
                meta: {
                    breadcrumb: "Nova Categoria"
                }
            },

            {
                path: "categories/:id/edit",
                name: "edit-category",
                component: () => import("../views/admin/EditCategory.vue"),
                meta: {
                    breadcrumb: "Editar Categoria"
                }
            },

            // =======================
            // Usuários
            // =======================

            {
                path: "users",
                name: "admin-users",
                component: () => import("../views/admin/AdminUsers.vue"),
                meta: {
                    breadcrumb: "Usuários"
                }
            },

            {
                path: "users/new",
                name: "new-user",
                component: () => import("../views/admin/CreateUser.vue"),
                meta: {
                    breadcrumb: "Novo Usuário"
                }
            },

            {
                path: "users/:id/edit",
                name: "edit-user",
                component: () => import("../views/admin/EditUser.vue"),
                meta: {
                    breadcrumb: "Editar Usuário"
                }
            },

            // =======================
            // Relatórios
            // =======================

            {
                path: "reports",
                name: "admin-reports",
                component: () => import("../views/admin/AdminReports.vue"),
                meta: {
                    breadcrumb: "Relatórios"
                }
            }
        ]
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to) => {

    const auth = useAuthStore();

    const requiresAuth = to.matched.some(
        record => record.meta.requiresAuth
    );

    const requiresAdmin = to.matched.some(
        record => record.meta.requiresAdmin
    );

    if (requiresAuth && !auth.isAuthenticated) {

        return {
            path: "/login",
            query: {
                redirect: to.fullPath
            }
        };

    }

    if (
        requiresAdmin &&
        auth.user?.role !== "ADMIN"
    ) {

        return "/";

    }

    if (
        auth.isAuthenticated &&
        (
            to.path === "/login" ||
            to.path === "/register"
        )
    ) {

        if (auth.user?.role === "ADMIN") {

            return "/admin/dashboard";

        }

        return "/";

    }

    return true;

});

export default router;