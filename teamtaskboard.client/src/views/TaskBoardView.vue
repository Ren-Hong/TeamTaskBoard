<script setup>
import TaskCard from '../components/TaskCard.vue'

const tasks = [
  { id: 1, title: '測試手機版搜尋', status: 'todo' },
  { id: 2, title: '驗證商品圖片', status: 'doing' },
  { id: 3, title: '建立 Azure SQL 資料庫', status: 'done' }
]
</script>

<template>
  <section>
    <h1>團隊任務看板</h1>
    <TaskCard v-for="task in tasks" :key="task.id" :task="task" />
  </section>
</template>
