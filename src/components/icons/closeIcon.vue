<template>
  <svg xmlns="http://www.w3.org/2000/svg"
       :class="`w-${size} h-${size}`"
       fill="none"
       stroke="currentColor"
       viewBox="0 0 24 24">
    <path stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12" />
  </svg>
</template>

<script setup lang="ts">
defineProps({
  size: { type: Number, default: 6 } // Tailwind w-6 h-6 为 1.5rem
})
</script>