<script setup>
import { onMounted, ref } from 'vue'
import Spinner from '@/components/ui/Spinner.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'
import { useAsyncAction } from '@/composables/useAsyncAction'
import { useToastStore } from '@/stores/toast'
import { productService } from '@/services/productService'
import { formatCurrency } from '@/utils/format'

const toast = useToastStore()
const products = ref([])

const { loading, error, run } = useAsyncAction()
const { loading: deleting, run: runDelete } = useAsyncAction()
const deletingId = ref(null)

async function loadProducts() {
  await run(async () => {
    products.value = await productService.getAll()
  })
}

async function deleteProduct(product) {
  if (!confirm(`¿Eliminar el producto "${product.name}"?`)) return

  deletingId.value = product.id
  try {
    await runDelete(() => productService.remove(product.id))
    products.value = products.value.filter((p) => p.id !== product.id)
    toast.success(`Producto "${product.name}" eliminado correctamente.`)
  } catch {
    // El interceptor de Axios ya muestra la notificación de error.
  } finally {
    deletingId.value = null
  }
}

onMounted(loadProducts)
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-gray-800">Productos</h1>
      <RouterLink
        to="/productos/nuevo"
        class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        + Nuevo producto
      </RouterLink>
    </div>

    <Spinner v-if="loading" label="Cargando productos..." />

    <AlertMessage v-else-if="error" type="error" :message="error" />

    <AlertMessage
      v-else-if="products.length === 0"
      type="info"
      message="No hay productos registrados todavía."
    />

    <div v-else class="overflow-hidden rounded-lg border bg-white shadow-sm">
      <table class="w-full text-left text-sm">
        <thead class="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th class="px-4 py-3">Nombre</th>
            <th class="px-4 py-3">Categoría</th>
            <th class="px-4 py-3">Precio</th>
            <th class="px-4 py-3">Stock</th>
            <th class="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          <tr v-for="product in products" :key="product.id">
            <td class="px-4 py-3 font-medium text-gray-800">{{ product.name }}</td>
            <td class="px-4 py-3 text-gray-600">{{ product.category?.name ?? '-' }}</td>
            <td class="px-4 py-3 text-gray-600">{{ formatCurrency(product.price) }}</td>
            <td class="px-4 py-3 text-gray-600">{{ product.stock }}</td>
            <td class="px-4 py-3 text-right">
              <RouterLink
                :to="`/productos/${product.id}/editar`"
                class="mr-3 text-sm font-medium text-blue-600 hover:underline"
              >
                Editar
              </RouterLink>
              <button
                type="button"
                class="text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
                :disabled="deleting && deletingId === product.id"
                @click="deleteProduct(product)"
              >
                {{ deleting && deletingId === product.id ? 'Eliminando...' : 'Eliminar' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
