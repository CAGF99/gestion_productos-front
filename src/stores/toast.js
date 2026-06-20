import { ref } from 'vue'
import { defineStore } from 'pinia'

let nextId = 1

export const useToastStore = defineStore('toast', () => {
  const toasts = ref([])

  function remove(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function push(type, message, timeout = 5000) {
    const id = nextId++
    toasts.value.push({ id, type, message })
    if (timeout > 0) {
      setTimeout(() => remove(id), timeout)
    }
    return id
  }

  function success(message, timeout) {
    return push('success', message, timeout)
  }

  function error(message, timeout) {
    return push('error', message, timeout)
  }

  function info(message, timeout) {
    return push('info', message, timeout)
  }

  return { toasts, push, remove, success, error, info }
})
