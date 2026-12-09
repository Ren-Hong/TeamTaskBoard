<script setup>
import TaskCard from './TaskCard.vue'

defineProps({
  title: { type: String, required: true },
  tasks: { type: Array, required: true }
})
</script>

<template>
  <section class="task-column">
    <h2 class="column-title">{{ title }}</h2>
    <TaskCard v-for="task in tasks" :key="task.id" :task="task" />
  </section>
</template>

<style scoped>
.task-column {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1rem;
}

.column-title {
  font-weight: 600;
  margin-bottom: 0.5rem;
}
</style>
