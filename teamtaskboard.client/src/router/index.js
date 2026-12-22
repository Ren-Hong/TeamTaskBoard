import { createRouter, createWebHistory } from 'vue-router'
import ProjectListView from '../views/ProjectListView.vue'
import TaskBoardView from '../views/TaskBoardView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/projects' },
    { path: '/projects', name: 'projects', component: ProjectListView },
    { path: '/projects/:projectId', name: 'project-board', component: TaskBoardView, props: true }

    //     路由設定 / projects /: projectId
    //     實際網址 / projects / 2
    //                          ↑
    //                   projectId = '2'
    // : 代表這個位置是一個動態參數，名稱叫做 projectId。
    // props: true 這行非常關鍵！它告訴 Vue Router，請將剛剛從網址取得的參數傳給對應的元件。
    // 假設網址是 / projects / 2，概念上就相當於 Vue Router 幫你寫了：<TaskBoardView projectId="2" />

    // 所以你只要記住這三個分工：
    // :projectId → 從網址指定位置取得參數。
    // props: true → 將路由參數傳給元件。
    // defineProps() → 宣告並接收元件參數。
    // 這三個設定是透過相同的參數名稱 projectId 串起來的。
  ]
})

//等價於
// const router = createRouter({....
// export default router
