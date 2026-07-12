import { defineStore } from "pinia"

interface User {
  id: number
  name: string
  email: string
  role: "USER" | "ADMIN"
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
    token: "",
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => state.user !== null
  },

  actions: {

    async login(email: string, password: string) {

      this.loading = true

      await new Promise(resolve => setTimeout(resolve, 1000))

      // ADMIN
      if (
        email === "admin@devstore.com" &&
        password === "123456"
      ) {

        this.user = {
          id: 1,
          name: "Administrador",
          email,
          role: "ADMIN"
        }

        this.token = "token_admin"

        this.loading = false
        return true
      }

      // USER
      if (
        email === "user@devstore.com" &&
        password === "123456"
      ) {

        this.user = {
          id: 2,
          name: "Cliente",
          email,
          role: "USER"
        }

        this.token = "token_user"

        this.loading = false
        return true
      }

      // Login inválido
      this.loading = false

      throw new Error("Credenciais inválidas")
    },

    async register(name: string, email: string, password: string) {

      this.loading = true

      await new Promise(resolve => setTimeout(resolve, 1000))

      this.user = {
        id: Date.now(),
        name,
        email,
        role: "USER"
      }

      this.token = "token_user"

      this.loading = false
    },

    loginAsUser() {
      this.user = {
        id: 1,
        name: "Cliente",
        email: "user@devstore.com",
        role: "USER"
      }

      this.token = "token_user"
    },

    loginAsAdmin() {
      this.user = {
        id: 2,
        name: "Administrador",
        email: "admin@devstore.com",
        role: "ADMIN"
      }

      this.token = "token_admin"
    },

    logout() {
      this.user = null
      this.token = ""
    }

  }
})