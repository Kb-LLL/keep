import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import ChatContainer from '../components/ChatContainer.vue'

const routes = [
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/', component: ChatContainer, meta: { requireAuth: true } },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 路由守卫：未登录跳转到登录页
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('satoken')
    if (to.meta.requireAuth && !token) {
        next('/login')
    } else if ((to.path === '/login' || to.path === '/register') && token) {
        next('/')  // 已登录就不让进登录页了
    } else {
        next()
    }
})

export default router