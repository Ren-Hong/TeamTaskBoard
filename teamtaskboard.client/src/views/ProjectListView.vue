<script setup>
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import { projects } from '../data/projects.js'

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
    <form @submit.prevent="addProject">
      <p>
        <label>專案名稱 <input v-model="form.name" required /></label>
      </p>
      <p>
        <label>專案描述 <input v-model="form.description" placeholder="選填" /></label>
      </p>
      <button type="submit" :disabled="!form.name.trim()">新增專案</button>
      <button type="button" @click="clearForm">清空</button>
    </form>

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
