import { ref } from 'vue'

export const projects = ref([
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
])
