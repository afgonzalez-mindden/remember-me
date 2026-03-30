<template>
  <ul>
    <resource-card
      v-for="resource in resources"
      :key="resource.id"
      v-bind="resource"
    ></resource-card>
  </ul>
</template>
<script setup lang="ts">
// Components
import ResourceCard from "./ResourceCard.vue";

// Interfaces
import type Resource from "@/interfaces/Resource.ts";

// State
const props = defineProps<{
  resources: Resource[];
}>();
</script>

<style scoped>
ul {
  list-style: none;
  margin: 0 auto;
  max-width: 50rem;
}
</style>
