<script setup>
defineProps({
  label: {
    type: String,
    default: 'Cargando...',
  },
})
</script>

<template>
  <div class="flex items-center gap-2 text-gray-500" role="status">
    <span
      class="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"
    ></span>
    <span class="text-sm">{{ label }}</span>
  </div>
</template>
