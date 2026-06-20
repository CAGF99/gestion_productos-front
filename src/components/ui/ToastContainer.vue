<script setup>
import { useToastStore } from '@/stores/toast'

const toastStore = useToastStore()

const styles = {
  success: 'bg-green-600',
  error: 'bg-red-600',
  info: 'bg-blue-600',
}
</script>

<template>
  <div class="fixed top-4 right-4 z-50 flex w-80 flex-col gap-2">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        class="flex items-start justify-between gap-3 rounded-md px-4 py-3 text-sm text-white shadow-lg"
        :class="styles[toast.type] || styles.info"
      >
        <span>{{ toast.message }}</span>
        <button
          type="button"
          class="text-white/80 hover:text-white"
          aria-label="Cerrar notificación"
          @click="toastStore.remove(toast.id)"
        >
          &times;
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.2s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(16px);
}
</style>
