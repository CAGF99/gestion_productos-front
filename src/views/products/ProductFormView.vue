<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Spinner from '@/components/ui/Spinner.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'
import { useAsyncAction } from '@/composables/useAsyncAction'
import { useToastStore } from '@/stores/toast'
import { productService } from '@/services/productService'
import { categoryService } from '@/services/categoryService'

const route = useRoute()
const router = useRouter()
const toast = useToastStore()

const productId = computed(() => route.params.id ?? null)
const isEditing = computed(() => productId.value !== null)

const form = reactive({
  name: '',
  description: '',
  price: '',
  stock: '',
  category_id: '',
})

const categories = ref([])

const { loading: loadingInitialData, error: loadError, run: runLoad } = useAsyncAction()
const { loading: submitting, success: submitSuccess, error: submitError, run: runSubmit } = useAsyncAction()

async function loadInitialData() {
  await runLoad(async () => {
    categories.value = await categoryService.getAll()

    if (isEditing.value) {
      const product = await productService.getById(productId.value)
      form.name = product.name ?? ''
      form.description = product.description ?? ''
      form.price = product.price ?? ''
      form.stock = product.stock ?? ''
      form.category_id = product.category ?? product.category?.id ?? ''
    }
  })
}

async function handleSubmit() {
  const payload = {
    name: form.name,
    description: form.description,
    price: Number(form.price),
    stock: Number(form.stock),
    category_id: form.category_id,
  }

  try {
    await runSubmit(() =>
      isEditing.value
        ? productService.update(productId.value, payload)
        : productService.create(payload),
    )

    toast.success(isEditing.value ? 'Producto actualizado correctamente.' : 'Producto creado correctamente.')
    router.push('/productos')
  } catch {
    // El interceptor de Axios ya muestra la notificación de error; el mensaje inline queda en submitError.
  }
}

onMounted(loadInitialData)
</script>

<template>
  <div class="max-w-xl space-y-4">
    <h1 class="text-2xl font-semibold text-gray-800">
      {{ isEditing ? 'Editar producto' : 'Nuevo producto' }}
    </h1>

    <Spinner v-if="loadingInitialData" label="Cargando datos..." />

    <AlertMessage v-else-if="loadError" type="error" :message="loadError" />

    <form v-else class="space-y-4 rounded-lg border bg-white p-6 shadow-sm" @submit.prevent="handleSubmit">
      <AlertMessage v-if="submitError" type="error" :message="submitError" />
      <AlertMessage
        v-if="submitSuccess"
        type="success"
        :message="isEditing ? 'Producto actualizado correctamente.' : 'Producto creado correctamente.'"
      />

      <div>
        <label for="nombre" class="block text-sm font-medium text-gray-700">Nombre</label>
        <input
          id="nombre"
          v-model="form.name"
          type="text"
          required
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label for="descripcion" class="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea
          id="descripcion"
          v-model="form.description"
          rows="3"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        ></textarea>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="precio" class="block text-sm font-medium text-gray-700">Precio</label>
          <input
            id="precio"
            v-model="form.price"
            type="number"
            min="0"
            step="0.01"
            required
            class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label for="stock" class="block text-sm font-medium text-gray-700">Stock</label>
          <input
            id="stock"
            v-model="form.stock"
            type="number"
            min="0"
            step="1"
            required
            class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label for="categoria_id" class="block text-sm font-medium text-gray-700">Categoría</label>
        <select
          id="categoria_id"
          v-model="form.category_id"
          required
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="" disabled>Selecciona una categoría</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </div>

      <div class="flex items-center gap-3 pt-2">
        <button
          type="submit"
          :disabled="submitting"
          class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {{ submitting ? 'Guardando...' : 'Guardar' }}
        </button>
        <RouterLink to="/productos" class="text-sm font-medium text-gray-600 hover:underline">
          Cancelar
        </RouterLink>
      </div>
    </form>
  </div>
</template>
