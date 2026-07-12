import { reactive } from "vue"

export const uiStore = reactive({
  darkMode: false,

  toggleDark() {
    this.darkMode = !this.darkMode
    document.documentElement.classList.toggle("dark")
  }
})