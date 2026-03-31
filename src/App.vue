<template>
  <the-header></the-header>

  <main>
    <manage-view></manage-view>
  </main>
</template>

<script setup lang="ts">
// Imports
import { ref, reactive } from "vue";

// Components
import TheHeader from "./components/layout/TheHeader.vue";
import ManageView from "./components/UI/ManageView.vue";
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
