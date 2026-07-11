<script setup lang="ts">
import { reactive, computed } from "vue"
import { useRouter } from "vue-router"

import { useAuthStore } from "../stores/authStore"

import Card from "primevue/card"
import InputText from "primevue/inputtext"
import Password from "primevue/password"
import Button from "primevue/button"

// Toast
import { useToast } from "primevue/usetoast"

// Vuelidate
import useVuelidate from "@vuelidate/core"
import {
  required,
  email,
  minLength,
  sameAs
} from "@vuelidate/validators"

const router = useRouter()
const auth = useAuthStore()
const toast = useToast()

const form = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: ""
})

// Regras
const rules = computed(() => ({
  name: {
    required
  },

  email: {
    required,
    email
  },

  password: {
    required,
    minLength: minLength(6)
  },

  confirmPassword: {
    required,
    sameAs: sameAs(form.password)
  }
}))

const v$ = useVuelidate(rules, form)

async function register() {

  const valid = await v$.value.$validate()

  if (!valid) {

    toast.add({
      severity: "error",
      summary: "Erro",
      detail: "Corrija os campos destacados.",
      life: 3000
    })

    return
  }

  try {

    await auth.register(
      form.name,
      form.email,
      form.password
    )

    toast.add({
      severity: "success",
      summary: "Sucesso",
      detail: "Conta criada com sucesso!",
      life: 3000
    })

    router.push("/")

  } catch (error) {

    toast.add({
      severity: "error",
      summary: "Erro",
      detail: "Não foi possível criar a conta.",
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
        Criar Conta
      </div>
    </template>

    <template #content>

      <div class="flex flex-col gap-4">

        <!-- Nome -->
        <div>

          <label class="font-semibold block mb-2">
            Nome
          </label>

          <InputText
            v-model="form.name"
            placeholder="Digite seu nome"
            class="w-full"
            :class="{ 'p-invalid': v$.name.$error }"
          />

          <small
            v-if="v$.name.$error"
            class="text-red-500 block mt-1"
          >
            O nome é obrigatório.
          </small>

        </div>

        <!-- Email -->
        <div>

          <label class="font-semibold block mb-2">
            E-mail
          </label>

          <InputText
            v-model="form.email"
            placeholder="Digite seu e-mail"
            class="w-full"
            :class="{ 'p-invalid': v$.email.$error }"
          />

          <small
            v-if="v$.email.$error"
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

        <!-- Senha -->
        <div>

          <label class="font-semibold block mb-2">
            Senha
          </label>

          <Password
            v-model="form.password"
            toggleMask
            class="w-full"
            inputClass="w-full"
            :class="{ 'p-invalid': v$.password.$error }"
          />

          <small
            v-if="v$.password.$error"
            class="text-red-500 block mt-1"
          >

            <span v-if="v$.password.required.$invalid">
              A senha é obrigatória.
            </span>

            <span v-else-if="v$.password.minLength.$invalid">
              A senha deve possuir pelo menos 6 caracteres.
            </span>

          </small>

        </div>

        <!-- Confirmar Senha -->
        <div>

          <label class="font-semibold block mb-2">
            Confirmar Senha
          </label>

          <Password
            v-model="form.confirmPassword"
            toggleMask
            :feedback="false"
            class="w-full"
            inputClass="w-full"
            :class="{ 'p-invalid': v$.confirmPassword.$error }"
          />

          <small
            v-if="v$.confirmPassword.$error"
            class="text-red-500 block mt-1"
          >

            <span v-if="v$.confirmPassword.required.$invalid">
              Confirme sua senha.
            </span>

            <span v-else-if="v$.confirmPassword.sameAs.$invalid">
              As senhas não coincidem.
            </span>

          </small>

        </div>

        <!-- Botão -->
        <Button
          label="Criar Conta"
          icon="pi pi-user-plus"
          class="w-full"
          :loading="auth.loading"
          :disabled="auth.loading"
          @click="register"
        />

        <!-- Voltar -->
        <router-link to="/login">
          <Button
            label="Já tenho uma conta"
            icon="pi pi-sign-in"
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