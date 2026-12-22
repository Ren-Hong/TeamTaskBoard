<script setup>
import { RouterView, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <main>
    <RouterView :key="route.path" />
  </main>
</template>
