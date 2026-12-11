<script setup>
import { computed, ref } from 'vue'
import TaskColumn from '../components/TaskColumn.vue'

//ref() 是 Vue 提供的函式。你給它一個初始值，它會回傳一個 Vue 能追蹤的物件，原本的值放在這個物件的 .value 裡
//這一課先記三個就好：ref(初始值) 建立可追蹤的資料、.value 取出目前的值、computed 用這份資料算出各欄的任務。
const tasks = ref([
  { id: 1, title: '測試手機版搜尋', status: 'todo' },
  { id: 2, title: '驗證商品圖片', status: 'doing' },
  { id: 3, title: '建立 Azure SQL 資料庫', status: 'done' },
  { id: 4, title: '檢查購物車結帳流程', status: 'todo' },
  { id: 5, title: '整理商城上線檢查清單', status: 'todo' },
  { id: 6, title: '調整商品分類圖示', status: 'doing' },
  { id: 7, title: '撰寫賣場操作說明', status: 'doing' },
  { id: 8, title: '建立測試賣場', status: 'done' },
  { id: 9, title: '部署商城到 Azure', status: 'done' }
])

const newTaskTitle = ref('')
let nextTaskId = Math.max(0, ...tasks.value.map(task => task.id)) + 1

const todoTasks = computed(() => tasks.value.filter(task => task.status === 'todo'))
const doingTasks = computed(() => tasks.value.filter(task => task.status === 'doing'))
const doneTasks = computed(() => tasks.value.filter(task => task.status === 'done'))
// computed 接收一個計算函式(委派涵式) 委派會先收下你匿名函式，等有人需要結果時才執行。拿待辦清單來看：
// computed 接收一個函式，依任務狀態算出各欄的清單。
// 第一次讀取結果時才計算。依賴的資料沒變，就沿用上次的結果。
// 任務的 status 改變後，下次讀取結果時會重新篩選。

function addTask() {
  const title = newTaskTitle.value.trim()
  if (!title) return

  tasks.value.push({ id: nextTaskId, title, status: 'todo' })
  nextTaskId += 1
  newTaskTitle.value = ''
}

function completeTask(taskId) {
  const task = tasks.value.find(task => task.id === taskId)
  if (task) task.status = 'done'
}
</script>

<template>
  <section>
    <h1>團隊任務看板</h1>
    <!--v-model="newTaskTitle" 讓輸入框的文字和變數雙向同步。打字會更新變數，清空變數也會清空輸入框。-->
    <form @submit.prevent="addTask">
      <label for="new-task-title">任務標題</label>
      <input id="new-task-title" v-model="newTaskTitle" placeholder="輸入任務標題" required />
      <!--v-model="newTaskTitle" 的意思是：讓這個輸入框的文字和 newTaskTitle 保持同步。-->
      <!--v-bind 單向帶入：newTaskTitle 變了，輸入框會跟著更新。-->
      <!--v-model 雙向同步：除了變數能更新輸入框，你在輸入框打字也會更新 newTaskTitle。-->
      <button type="submit">新增</button>
    </form>
    <div class="board-columns">
      <!--@complete="completeTask" 是在設定事件監聽。意思是：「當這個 TaskColumn 發出 complete 事件，就呼叫我上面寫好的 completeTask 函式-->
      <!--: 是 v-bind 的縮寫。把父元件的 todoTasks 傳給子元件的 tasks prop。-->
      <!--@ 是 v-on 的縮寫。監聽子元件的 complete 事件，事件發生時執行 completeTask。-->
      <TaskColumn title="待辦" :tasks="todoTasks" @complete="completeTask" />
      <TaskColumn title="進行中" :tasks="doingTasks" @complete="completeTask" />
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
