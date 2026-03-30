<template>
  <div>
    <slot name="main"></slot>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
div {
  border-radius: 5px;
  margin: 5%;
  padding: 2rem;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
}
</style>
