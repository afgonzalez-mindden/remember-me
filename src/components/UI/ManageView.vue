<template>
  <single-container>
    <template #main>
      <default-button
        :isSelected="isActive('resources-list')"
        @click="activateTab('resources-list')"
        >Stored Resources</default-button
      >
      <default-button
        :isSelected="isActive('resources-add-form')"
        @click="activateTab('resources-add-form')"
        >Add Resource</default-button
      >
    </template>
  </single-container>
  <KeepAlive>
    <component :is="views[selectedTab]"></component>
  </KeepAlive>
</template>

<script setup lang="ts">
// imports
import { ref, reactive, provide, markRaw, type Component, computed } from "vue";
import ResourcesAddForm from "@/components/resources/ResourcesAddForm.vue";
import ResourcesList from "@/components/resources/ResourcesList.vue";

const views: Record<string, Component> = {
  "resources-list": markRaw(ResourcesList),
  "resources-add-form": markRaw(ResourcesAddForm),
};

// Interfaces
import type Resource from "@/interfaces/Resource.ts";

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

const selectedTab = ref<keyof typeof views>("resources-add-form");

// Methods
const activateTab = (tab: keyof typeof views) => {
  selectedTab.value = tab;
};
const isActive = (tab: string) => {
  const res = selectedTab.value === tab ? true : false;
  return res;
};
const addNewResource = (resource: Resource) => {
  resource.id = resources.length + 1;
  resources.push(resource);

  activateTab("resources-list");
};

const deleteResource = (resourceId: number) => {
  console.log(resourceId);
  const idx = resources.findIndex((res) => res.id === resourceId);

  if (idx !== -1) {
    resources.splice(idx, 1);
  }
};

// Provided
provide("resources", resources);
provide("addNewResource", addNewResource);
provide("deleteResource", deleteResource);
</script>

<style scoped></style>
