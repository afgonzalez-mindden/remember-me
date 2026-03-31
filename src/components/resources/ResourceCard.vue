<template>
  <li>
    <single-container>
      <template #main>
        <div class="title">
          <h3>{{ title }}</h3>
          <default-button type="button" @click="deleteResource(props.id)"
            >Delete</default-button
          >
        </div>
        <p>{{ description }}</p>
        <a :href="url" target="_blank">View Resource</a>
      </template>
    </single-container>
  </li>
</template>

<script setup lang="ts">
// Imports
import { inject } from "vue";

// Injections
type DeleteResource = (resourceId: number) => void;
const deleteResource = inject<DeleteResource>("deleteResource", () => {
  console.warn("No se encontró la función para borrar.");
});

const props = defineProps<{
  id: number;
  title: string;
  description: string;
  url: string;
}>();
</script>

<style scoped>
.title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

h3 {
  font-size: 2rem;
}

a {
  display: block;
}
</style>
