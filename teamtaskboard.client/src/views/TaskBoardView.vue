<script setup>
import TaskCard from '../components/TaskCard.vue'

const task = { title: '測試手機版搜尋', status: 'todo' }
</script>

<template>
  <section>
    <h1>團隊任務看板</h1>
    <TaskCard :task="task" />
  </section>
</template>
