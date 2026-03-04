import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'           // 首页
import Login from '../views/user/Login.vue'
import Select from '../views/Select.vue'
import Seller from '../views/seller/Seller.vue'
import Buyer from '../views/buyer/Buyer.vue'

const routes = [
  { path: '/', component: Home },              // 首页
  { path: '/login', component: Login },
  { path: '/select', component: Select },
  { path: '/seller', component: Seller },
  { path: '/buyer', component: Buyer },
  // 其他路由（如 /register、/products 等按需保留）
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 可选：添加路由守卫，保护需要登录的页面
const whiteList = ['/', '/login']               // 首页和登录页公开
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (whiteList.includes(to.path)) {
    next()                                       // 公开页面直接放行
  } else {
    if (token) {
      next()                                     // 已登录放行
    } else {
      next('/login')                              // 未登录跳转登录
    }
  }
})

export default router