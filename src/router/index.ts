import { createRouter, createWebHistory } from "vue-router"
import { auth } from "../store/auth"

const routes = [
  {
    path: "/",
    component: () => import("../layouts/ConsumerLayout.vue"),
    children: [
      {
        path: "",
        name: "home",
        component: () => import("../views/Home.vue"),
        meta: { breadcrumb: "Home" }
      },
      {
        path: "product/:id",
        name: "product",
        component: () => import("../views/ProductDetail.vue"),
        meta: { breadcrumb: "Produto" }
      },
      {
        path: "checkout",
        name: "checkout",
        component: () => import("../views/Checkout.vue"),
        meta: { requiresAuth: true, breadcrumb: "Checkout" }
      }
    ]
  },

  {
    path: "/admin",
    component: () => import("../layouts/AdminLayout.vue"),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: "",
        redirect: "/admin/products" // ✅ evita tela branca
      },
      {
        path: "products",
        name: "admin-products",
        component: () => import("../views/admin/AdminProducts.vue"),
        meta: { breadcrumb: "Produtos" }
      },
      {
        path: "reports",
        name: "admin-reports",
        component: () => import("../views/admin/AdminReports.vue"),
        meta: { breadcrumb: "Relatórios" }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

/* 🔐 GUARD GLOBAL MELHORADO */
router.beforeEach((to) => {

  const requiresAuth = to.matched.some(r => r.meta.requiresAuth)
  const requiresAdmin = to.matched.some(r => r.meta.requiresAdmin)

  if (requiresAuth && !auth.isAuthenticated) {
    alert("Você precisa estar logado!")
    return "/"
  }

  if (requiresAdmin && auth.role !== "ADMIN") {
    alert("Acesso restrito a ADMIN!")
    return "/"
  }

  return true
})

export default router