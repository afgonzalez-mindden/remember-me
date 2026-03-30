<template>
  <the-header></the-header>

  <main>
    <single-container>
      <template #main>
        <manage-view></manage-view>
      </template>
    </single-container>

    <section>
      <resources-list :resources="resources" />
    </section>
  </main>
</template>

<script setup lang="ts">
// Imports
import { ref, reactive } from "vue";

// Components
import TheHeader from "./components/layout/TheHeader.vue";
import ManageView from "./components/ManageView.vue";
import ResourcesList from "./components/resources/ResourcesList.vue";

// Interfaces
import type Resource from "./interfaces/Resource.ts";

// State variables
const resources = reactive<Resource[]>([
  {
    id: 1,
    title: "Vue Documentation",
    description: "Official documentation from Vue",
    url: "https://vuejs.org/guide/introduction.html",
  },
  {
    id: 2,
    title: "Nuxt Documentation",
    description: "Official documentation from Nuxt",
    url: "https://nuxt.com/docs/4.x/guide",
  },
]);
</script>

<style>
@import "@/css/global.css";

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  margin: 0;
}
</style>
