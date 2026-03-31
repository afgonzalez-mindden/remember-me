<template>
  <single-container>
    <template #main>
      <h2>Add New Resource</h2>
      <form @submit.prevent="saveResource">
        <label>
          Title:
          <input type="text" v-model="newResource.title" />
        </label>
        <label>
          Description:
          <textarea rows="5" v-model="newResource.description"></textarea>
        </label>
        <label>
          Link:
          <input type="text" v-model="newResource.url" />
        </label>
        <default-button type="submit" id="saveButton" :isDisabled="isSalvable"
          >Save</default-button
        >
      </form>
    </template>
  </single-container>
</template>
<script setup lang="ts">
// Imports
import { reactive, ref, computed, inject } from "vue";
import Resource from "@/interfaces/Resource";

// Injections
type AddResourceFn = (resource: Resource) => void;
const addNewResource = inject<AddResourceFn>("addNewResource");

// State
const newResource: Resource = reactive({
  id: 0,
  title: "",
  description: "",
  url: "",
});

// Computed variables
const isSalvable = computed(() => {
  let save =
    newResource.title && newResource.description && newResource.url
      ? false
      : true;

  return save;
});

// Methods
function saveResource() {
  const resourceToAdd: Resource = { ...newResource };

  if (addNewResource) {
    addNewResource(resourceToAdd);
  }

  newResource.title = "";
  newResource.description = "";
  newResource.url = "";
}
</script>

<style scoped>
h2 {
  font-size: 2rem;
  color: var(--color-principal);
  text-align: center;
  text-transform: uppercase;
  margin-bottom: 2rem;
}

label {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 2rem;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-principal);
}

label:last-child {
  margin-bottom: 0;
}

input,
textarea {
  margin-left: 10%;
  width: 70%;
}

#saveButton {
  display: block;
  margin: 0 auto;
  color: white;
  background-color: var(--color-principal);
}

#saveButton:hover {
  background-color: var(--color-principal-low);
}

#saveButton:disabled {
  background-color: #ccc;
  color: #646464;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
