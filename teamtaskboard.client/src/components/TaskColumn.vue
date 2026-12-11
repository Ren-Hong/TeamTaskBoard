<script setup>
import TaskCard from './TaskCard.vue'

defineProps({
  title: { type: String, required: true },
  tasks: { type: Array, required: true }
})
const emit = defineEmits(['complete', 'edit'])
//['complete'] 是事件名稱的陣列。它告訴 Vue：「這個const emit元件會發出一種叫 complete 的事件。」
//const emit = 把 Vue 提供的發送函式存到 emit 這個變數，之後就可以呼叫它。

function forwardComplete(taskId) {
  emit('complete', taskId)
}

function forwardEdit(taskId) {
  emit('edit', taskId)
}
</script>

<template>
  <section class="task-column">
    <h2 class="column-title">{{ title }}</h2>
    <TaskCard v-for="task in tasks"
              :key="task.id"
              :task="task"
              @complete="forwardComplete"
              @edit="forwardEdit" />
    <!--左邊 @complete 監聽子元件 TaskCard 發出的 complete 事件。-->
    <!--Vue 把任務 ID 傳給 forwardComplete，再由欄位轉交給看板。-->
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
