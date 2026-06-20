<script setup>
import { onMounted, ref } from 'vue'
import Spinner from '@/components/ui/Spinner.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'
import { useAsyncAction } from '@/composables/useAsyncAction'
import { categoryService } from '@/services/categoryService'

const categories = ref([])
const { loading, error, run } = useAsyncAction()

async function loadCategories() {
  await run(async () => {
    const data = await categoryService.getAll()
    categories.value = data
    console.log(data);
  })
}

onMounted(loadCategories)
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-gray-800">Categorías</h1>
      <button
        type="button"
        class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
        @click="loadCategories"
      >
        Recargar
      </button>
    </div>

    <Spinner v-if="loading" label="Cargando categorías..." />

    <AlertMessage v-else-if="error" type="error" :message="error" />

    <AlertMessage
      v-else-if="categories.length === 0"
      type="info"
      message="No hay categorías registradas todavía."
    />

    <div v-else class="overflow-hidden rounded-lg border bg-white shadow-sm">
      <table class="w-full text-left text-sm">
        <thead class="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th class="px-4 py-3">Nombre</th>
            <!-- <th class="px-4 py-3">Descripción</th> -->
          </tr>
        </thead>
        <tbody class="divide-y">
          <tr v-for="category in categories" :key="category.id">
            <td class="px-4 py-3 font-medium text-gray-800">{{ category.name }}</td>
            <!-- <td class="px-4 py-3 text-gray-600">{{ category.descripcion ?? '-' }}</td> -->
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
