<script setup>
defineProps({ task: Object })
</script>

<template>
  <article>
    <h3>{{ task.title }}</h3>
  </article>
</template>
