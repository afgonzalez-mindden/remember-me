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
// Imports
import { inject } from "vue";

// Components
import ResourceCard from "./ResourceCard.vue";

// Interfaces
import type Resource from "@/interfaces/Resource.ts";

// Injections
const resources = inject<Resource[]>("resources");
</script>

<style scoped>
ul {
  list-style: none;
  margin: 0 auto;
}
</style>
