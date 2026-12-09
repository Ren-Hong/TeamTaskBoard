<script setup>
defineProps({ task: Object })
</script>

<template>
  <article>
    <h2>{{ task.title }}</h2>
  </article>
</template>
