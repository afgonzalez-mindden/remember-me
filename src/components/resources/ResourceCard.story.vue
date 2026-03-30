<template>
  <Story title="Resource Card">
    <Variant title="Vista Normal">
      <ResourceCard
        title="Mi Recurso"
        description="Una descripción"
        url="https://google.com"
      />
    </Variant>

    <Variant title="Texto Largo">
      <ResourceCard
        title="Texto Largo"
        description="Esta es una prueba de diseño para verificar cómo el componente maneja una cantidad considerable de texto. Es fundamental asegurar que la tarjeta mantenga su estructura visual, que los botones no se desplacen de forma extraña y que el espaciado sea consistente incluso cuando el contenido descriptivo es extenso y detallado aquí."
        url="#"
      />
    </Variant>
  </Story>
</template>

<script setup lang="ts">
import ResourceCard from "./ResourceCard.vue";
import "@/css/global.css";
</script>

<style scoped></style>
