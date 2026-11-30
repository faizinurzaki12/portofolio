<script setup>
defineProps({
  label: { type: String, required: true },
})
</script>

<template>
  <span class="badge">{{ label }}</span>
</template>
