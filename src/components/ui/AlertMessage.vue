<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator: (v) => ['success', 'error', 'info', 'warning'].includes(v),
  },
  message: {
    type: String,
    required: true,
  },
})

const styles = {
  success: 'bg-green-50 text-green-800 border-green-300',
  error: 'bg-red-50 text-red-800 border-red-300',
  info: 'bg-blue-50 text-blue-800 border-blue-300',
  warning: 'bg-yellow-50 text-yellow-800 border-yellow-300',
}
</script>

<template>
  <div class="flex items-start gap-2 rounded-md border px-4 py-3 text-sm" :class="styles[props.type]" role="alert">
    <span class="font-medium">{{ message }}</span>
  </div>
</template>
