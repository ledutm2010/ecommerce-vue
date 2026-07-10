<template>
  <div class="flex min-h-screen bg-gray-100">

    <!-- SIDEBAR -->
    <aside class="w-64 bg-gray-900 text-white p-4 flex flex-col">
      <h2 class="text-xl font-bold mb-6">Admin</h2>

      <router-link to="/admin/products" class="mb-2">
        📦 Produtos
      </router-link>

      <router-link to="/admin/reports">
        📊 Relatórios
      </router-link>

      <div class="flex-1"></div>

      <router-link to="/" class="mt-6 text-sm text-gray-400">
        ← Voltar loja
      </router-link>
    </aside>

    <!-- CONTEÚDO -->
    <div class="flex-1 flex flex-col">

      <!-- HEADER ADMIN -->
      <header class="bg-white p-4 shadow">
        <h1 class="font-bold text-lg">Dashboard Administrativo</h1>
      </header>

      <!-- PÁGINAS ADMIN -->
      <main class="p-6">
        <router-view />
      </main>

    </div>

  </div>
</template>