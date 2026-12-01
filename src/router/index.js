import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
// import AboutView from '../views/About.vue'

const router = createRouter({
  // 特別注意：這裡用 Hash 模式（網址會長得像 /#/about）
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView }
    //{ path: '/about', component: AboutView }
  ]
})

export default router