import { reactive } from "vue"

export const auth = reactive({
  isAuthenticated: false,
  role: "USER" as "USER" | "ADMIN",

  loginAsUser() {
    this.isAuthenticated = true
    this.role = "USER"
    console.log("Logado como USER")
  },

  loginAsAdmin() {
    this.isAuthenticated = true
    this.role = "ADMIN"
    console.log("Logado como ADMIN")
  },

  logout() {
    this.isAuthenticated = false
    this.role = "USER"
    console.log("Logout")
  }
})