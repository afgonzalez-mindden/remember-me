<template>
  <button
    type="button"
    :class="{ selected: isSelected }"
    :disabled="isDisabled"
  >
    <slot></slot>
  </button>
</template>
<script setup lang="ts">
const props = defineProps({
  isDisabled: Boolean,
  isSelected: Boolean,
});
</script>
<style scoped>
button {
  margin-right: 1rem;
}

.selected {
  background-color: var(--color-principal);
  color: white;
}

button:hover {
  background-color: var(--color-principal-low);
}
</style>
