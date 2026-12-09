<script setup>
import TaskColumn from '../components/TaskColumn.vue'

const tasks = [
  { id: 1, title: '測試手機版搜尋', status: 'todo' },
  { id: 2, title: '驗證商品圖片', status: 'doing' },
  { id: 3, title: '建立 Azure SQL 資料庫', status: 'done' },
  { id: 4, title: '檢查購物車結帳流程', status: 'todo' },
  { id: 5, title: '整理商城上線檢查清單', status: 'todo' },
  { id: 6, title: '調整商品分類圖示', status: 'doing' },
  { id: 7, title: '撰寫賣場操作說明', status: 'doing' },
  { id: 8, title: '建立測試賣場', status: 'done' },
  { id: 9, title: '部署商城到 Azure', status: 'done' }
]

const todoTasks = tasks.filter(task => task.status === 'todo')
const doingTasks = tasks.filter(task => task.status === 'doing')
const doneTasks = tasks.filter(task => task.status === 'done')
</script>

<template>
  <section>
    <h1>團隊任務看板</h1>
    <div class="board-columns">
      <TaskColumn title="待辦" :tasks="todoTasks" />
      <TaskColumn title="進行中" :tasks="doingTasks" />
      <TaskColumn title="完成" :tasks="doneTasks" />
    </div>
  </section>
</template>

<style scoped>
.board-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
</style>
