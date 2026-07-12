import { createRouter, createWebHistory } from "vue-router"
import { useAuthStore } from "../stores/authStore"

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
        path: "login",
        name: "login",
        component: () => import("../views/Login.vue"),
        meta: { breadcrumb: "Login" }
      },
      {
        path: "register",
        name: "register",
        component: () => import("../views/Register.vue"),
        meta: { breadcrumb: "Criar Conta" }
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
      requiresAdmin: true
    },
    children: [
      {
        path: "",
        redirect: "/admin/products"
      },
      {
        path: "products",
        name: "admin-products",
        component: () => import("../views/admin/AdminProducts.vue"),
        meta: {
          breadcrumb: "Produtos"
        }
      },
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
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {

  const auth = useAuthStore()

  const requiresAuth = to.matched.some(
    record => record.meta.requiresAuth
  )

  const requiresAdmin = to.matched.some(
    record => record.meta.requiresAdmin
  )

  // Usuário precisa estar logado
  if (requiresAuth && !auth.isAuthenticated) {
    return {
      path: "/login",
      query: {
        redirect: to.fullPath
      }
    }
  }

  // Área administrativa
  if (requiresAdmin && auth.user?.role !== "ADMIN") {
    return "/"
  }

  // Usuário já logado não deve acessar Login/Register
  if (
    auth.isAuthenticated &&
    (to.path === "/login" || to.path === "/register")
  ) {

    if (auth.user?.role === "ADMIN") {
      return "/admin/products"
    }

    return "/"
  }

  return true

})

export default router