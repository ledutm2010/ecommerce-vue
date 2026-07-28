<script setup lang="ts">
import { reactive, computed } from "vue"
import { useRouter, useRoute } from "vue-router"

import Card from "primevue/card"
import InputText from "primevue/inputtext"
import Password from "primevue/password"
import Button from "primevue/button"

import { useAuthStore } from "../stores/authStore"

// Toast
import { useToast } from "primevue/usetoast"

// Vuelidate
import useVuelidate from "@vuelidate/core"
import {
  required,
  email
} from "@vuelidate/validators"

const router = useRouter()
const route = useRoute()

const auth = useAuthStore()
const toast = useToast()

const form = reactive({
  email: "",
  password: ""
})

// Regras
const rules = computed(() => ({
  email: {
    required,
    email
  },
  password: {
    required
  }
}))

const v$ = useVuelidate(rules, form)

async function login() {

  const valid = await v$.value.$validate()

  if (!valid) {

    toast.add({
      severity: "error",
      summary: "Erro",
      detail: "Preencha os campos corretamente.",
      life: 3000
    })

    return
  }

  try {

    await auth.login(
      form.email,
      form.password
    )

    toast.add({
      severity: "success",
      summary: "Sucesso",
      detail: "Login realizado com sucesso!",
      life: 3000
    })

    const redirect = route.query.redirect as string

    if (redirect) {

      router.push(redirect)

    } else {

      if (auth.user?.role === "ADMIN") {
        router.push("/admin/dashboard")
      } else {
        router.push("/")
      }

    }

  } catch (error) {

    toast.add({
      severity: "error",
      summary: "Erro",
      detail: "Credenciais inválidas.",
      life: 3000
    })

  }

}
</script>

<template>

<div class="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">

  <Card class="w-full max-w-md shadow-2xl">

    <template #title>

      <div class="text-center text-2xl font-bold">
        Login
      </div>

    </template>

    <template #content>

      <div class="flex flex-col gap-4">

        <!-- EMAIL -->
        <div>

          <label class="font-semibold block mb-2">
            E-mail
          </label>

          <InputText
            v-model="form.email"
            placeholder="Digite seu e-mail"
            class="w-full"
            :class="{ 'p-invalid': v$?.email?.$error }"
          />

          <small
            v-if="v$?.email?.$error"
            class="text-red-500 block mt-1"
          >

            <span v-if="v$.email.required.$invalid">
              O e-mail é obrigatório.
            </span>

            <span v-else-if="v$.email.email.$invalid">
              Digite um e-mail válido.
            </span>

          </small>

        </div>

        <!-- SENHA -->
        <div>

          <label class="font-semibold block mb-2">
            Senha
          </label>

          <Password
            v-model="form.password"
            toggleMask
            :feedback="false"
            class="w-full"
            inputClass="w-full"
            :class="{ 'p-invalid': v$?.password?.$error }"
          />

          <small
            v-if="v$?.password?.$error"
            class="text-red-500 block mt-1"
          >
            A senha é obrigatória.
          </small>

        </div>

        <!-- LOGIN -->
        <Button
          label="Entrar"
          icon="pi pi-sign-in"
          class="w-full"
          :loading="auth.loading"
          :disabled="auth.loading"
          @click="login"
        />

        <!-- REGISTRO -->
        <router-link to="/register">
          <Button
            label="Criar Conta"
            icon="pi pi-user-plus"
            severity="secondary"
            outlined
            class="w-full"
          />
        </router-link>

      </div>

    </template>

  </Card>

</div>

</template>