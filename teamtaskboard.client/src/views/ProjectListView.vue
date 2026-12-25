<script setup>
import { onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { projects } from '../data/projects.js'

const isLoading = ref(false)
const loadError = ref('')

// onMounted() 是 Vue 提供的生命週期函式。它的意思是：等這個元件的畫面已經放進網頁後，再執行裡面的程式。
// 「生命週期」就是一個 Vue 元件從建立、顯示、更新到移除的過程。Vue 在這些階段提供了可以執行程式碼的時機。
// 可以把元件想成一個有開關的頁面：
// 建立元件 → 顯示到畫面 → 資料改變、畫面更新 → 離開頁面、元件移除
//                ↑
//            onMounted

async function loadProjects() {
  if (isLoading.value) return

  isLoading.value = true
  loadError.value = ''

  try {
    const response = await fetch('/api/projects')
    if (!response.ok) {
      throw new Error(`API 回應錯誤：${response.status}`)
    }

    const apiProjects = await response.json()
    const savedProjects = localStorage.getItem('team-task-board-projects')
    projects.value = savedProjects ? JSON.parse(savedProjects) : apiProjects
  } catch {
    loadError.value = '無法載入專案，請確認後端 API 已啟動。'
  } finally {
    isLoading.value = false
  }
}

onMounted(loadProjects)

//          ref()                   reactive()

//   ┌───────────────┐
//   │ Getter/Setter │
//   │    .value     │
//   │       ↓       │
//   │ ┌───────────┐ │            ┌───────────┐
//   │ │   Proxy   │ │            │   Proxy   │
//   │ │ name:小明 │ │            │ name: 小明 │
//   │ │ age: 25   │ │            │ age: 25   │
//   │ └───────────┘ │            └───────────┘
//   └───────────────┘

// user.value.name                user.name
// ref：建立一個響應式容器，透過.value 存取資料。
// reactive：直接建立物件的響應式代理。

// 我要宣告一個響應式變數
//           │
//           ▼
// 是字串、數字、布林嗎？
//     ├── 是 → ref
//     └── 否
//           │
//           ▼
// 未來會整筆替換資料嗎？
//     ├── 是 → ref
//     └── 否
//           │
//           ▼
// 是固定結構且相關的多個欄位嗎？
//     ├── 是 → reactive
//     └── 否 → ref

// 如果整個專案全部使用 ref 可以嗎？
// 完全可以，而且 Vue 官方也建議優先使用 ref 作為宣告響應式狀態的主要 API。
// reactive 在物件重新賦值、解構等方面有一些需要注意的限制。
// 所以你不用刻意追求兩種都要用到，也不用擔心選錯會造成很大的效能差異。
// 我的實務習慣就是：清單用 ref、單值用 ref、表單用 reactive、整筆替換用 ref。
// 這是一套方便記憶的開發習慣，並非 Vue 的強制規定。
// reactive 讓整份表單具有響應性，讀寫欄位時直接用 form.name。
const form = reactive({
  name: '',
  description: ''
})

function clearForm() {
  form.name = ''
  form.description = ''
}

function addProject() {
  const name = form.name.trim()
  if (!name) return

  // 路由傳來的 projectId 是字串，所以算完編號後要轉回字串。
  const ids = projects.value.map(project => Number(project.id))
  const nextId = Math.max(0, ...ids) + 1

  // 建立新物件，讓清空表單不會改到已新增的專案。
  projects.value.push({
    id: String(nextId),
    name,
    description: form.description.trim(),
    tasks: []
  })

  clearForm()
}
</script>

<template>
  <section>
    <h1>專案列表</h1>
    <p v-if="isLoading" role="status">載入專案中…</p>
    <p v-else-if="loadError" role="alert">{{ loadError }}</p>
    <form @submit.prevent="addProject">
      <p>
        <label>專案名稱 <input v-model="form.name" required /></label>
      </p>
      <p>
        <label>專案描述 <input v-model="form.description" placeholder="選填" /></label>
      </p>
      <button type="submit" :disabled="!form.name.trim() || isLoading">新增專案</button>
      <button type="button" @click="clearForm">清空</button>
    </form>
    <button type="button" :disabled="isLoading" @click="loadProjects">
      {{ isLoading ? '載入中…' : '重新載入專案' }}
    </button>
    <button v-if="loadError" type="button" :disabled="isLoading" @click="loadProjects">
      重試
    </button>

    <ul>
      <li v-for="project in projects" :key="project.id">
        <RouterLink :to="{ name: 'project-board', params: { projectId: project.id } }">
          {{ project.name }}
        </RouterLink>
        <span v-if="project.description"> — {{ project.description }}</span>
      </li>
    </ul>
  </section>
</template>
