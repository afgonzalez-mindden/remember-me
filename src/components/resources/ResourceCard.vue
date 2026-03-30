<template>
  <li>
    <single-container>
      <template #main>
        <div class="title">
          <h3>{{ title }}</h3>
          <button type="button">Delete</button>
        </div>
        <p>{{ description }}</p>
        <a :href="url" target="_blank">View Resource</a>
      </template>
    </single-container>
  </li>
</template>

<script setup lang="ts">
import SingleContainer from "@/components/UI/SingleContainer.vue";
const props = defineProps({
  title: String,
  description: String,
  url: String,
});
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
