<script setup>
const navLinks = [
  { to: '/', label: 'Dashboard' },
  { to: '/productos', label: 'Productos' },
  { to: '/categorias', label: 'Categorías' },
]
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="border-b bg-white">
      <nav class="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
        <span class="text-lg font-semibold text-gray-800">Gestión de Productos</span>
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="text-sm font-medium text-gray-600 hover:text-blue-600"
          active-class="text-blue-600"
          exact-active-class="text-blue-600"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </header>

    <main class="mx-auto max-w-5xl px-4 py-6">
      <RouterView />
    </main>
  </div>
</template>
