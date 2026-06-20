<script setup>
import { onMounted, ref } from 'vue'
import Spinner from '@/components/ui/Spinner.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'
import { useAsyncAction } from '@/composables/useAsyncAction'
import { productService } from '@/services/productService'
import { categoryService } from '@/services/categoryService'

const { loading, error, run } = useAsyncAction()
const totalProducts = ref(0)
const totalCategories = ref(0)

async function loadSummary() {
  await run(async () => {
    const [products, categories] = await Promise.all([
      productService.getAll(),
      categoryService.getAll(),
    ])
    totalProducts.value = Array.isArray(products) ? products.length : 0
    totalCategories.value = Array.isArray(categories) ? categories.length : 0
  })
}

onMounted(loadSummary)
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-semibold text-gray-800">Dashboard</h1>

    <Spinner v-if="loading" label="Cargando resumen..." />

    <AlertMessage v-else-if="error" type="error" :message="error" />

    <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <RouterLink
        to="/productos"
        class="rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md"
      >
        <p class="text-sm text-gray-500">Productos</p>
        <p class="mt-1 text-3xl font-bold text-gray-800">{{ totalProducts }}</p>
        <p class="mt-2 text-sm font-medium text-blue-600">Ver listado →</p>
      </RouterLink>

      <RouterLink
        to="/categorias"
        class="rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md"
      >
        <p class="text-sm text-gray-500">Categorías</p>
        <p class="mt-1 text-3xl font-bold text-gray-800">{{ totalCategories }}</p>
        <p class="mt-2 text-sm font-medium text-blue-600">Ver listado →</p>
      </RouterLink>
    </div>

    <RouterLink
      to="/productos/nuevo"
      class="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      + Nuevo producto
    </RouterLink>
  </div>
</template>
