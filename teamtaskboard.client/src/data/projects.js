import { ref, watch } from 'vue'

const defaultProjects = [
  {
    id: '1',
    name: '綠葉市集上線',
    tasks: [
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
  },
  {
    id: '2',
    name: '團隊任務看板開發',
    tasks: [
      { id: 1, title: '規劃新增專案表單', status: 'todo' },
      { id: 2, title: '測試專案切換', status: 'doing' },
      { id: 3, title: '完成任務標題編輯', status: 'done' }
    ]
  }
]

function loadProjects() {
  const savedProjects = localStorage.getItem('team-task-board-projects')
  if (!savedProjects) return defaultProjects

  try {
    const parsedProjects = JSON.parse(savedProjects)
    return Array.isArray(parsedProjects) ? parsedProjects : defaultProjects
  } catch {
    return defaultProjects
  }
}

export const projects = ref(loadProjects())
//computed 會回傳計算結果 watch 在改變時執行動作
watch(
  projects, //projects 是監聽目標。
  currentProjects => { // currentProjects => { ... } 是變更後要做的事。Vue 把最新資料交給 currentProjects，再轉成 JSON 文字存入 localStorage。
    localStorage.setItem('team-task-board-projects', JSON.stringify(currentProjects))
  },
  { deep: true }
  // { deep: true } 是 watch 的設定，意思是往 projects 裡面看，連巢狀資料變動也要監聽。
  // projects
  //  └── 專案
  //        └── tasks
  //               └── 任務
  //                     ├── title
  //                     └── status
)
