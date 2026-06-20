import { ref } from 'vue'

export function useAsyncAction() {
  const loading = ref(false)
  const success = ref(false)
  const error = ref(null)

  async function run(fn) {
    loading.value = true
    success.value = false
    error.value = null
    try {
      const result = await fn()
      success.value = true
      return result
    } catch (err) {
      error.value = err.friendlyMessage || err.message || 'Ocurrió un error inesperado.'
      throw err
    } finally {
      loading.value = false
    }
  }

  function reset() {
    loading.value = false
    success.value = false
    error.value = null
  }

  return { loading, success, error, run, reset }
}
