import Vue from 'vue'
import VueRouter from 'vue-router'
import AdminLayout from '@/views/admin/layout'
import nav from '@/configs/nav'
import { getToken } from '@/utils/tokenUtils'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login')
  },
  {
    path: '/',
    name: 'Admin',
    redirect: nav[0],
    component: AdminLayout,
    children: nav
  }
]

const router = new VueRouter({
  routes
})

router.beforeEach((to, from, next) => {
  if (to.name !== 'Login' && !getToken()) { // 未登录
    next({ name: 'Login' })
    return
  }

  if (to.matched && to.matched.length > 0) { // 正常
    next()
    return
  }

  const multiSlashRegex = /\/\/+/i
  let path = to.path
  if (path.search(multiSlashRegex >= 0)) { // 双斜杠去重
    path = path.replace(multiSlashRegex, '/')
    next(path)
    return
  }

  next({ name: 'Admin' }) // 404
})

export default router
