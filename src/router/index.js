import Vue from 'vue'
import VueRouter from 'vue-router'
import AdminLayout from '../views/admin/layout'
import nav from '../configs/nav'
import { getToken } from '@/utils/tokenUtils'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/admin'
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: {
      adminRoot: true
    },
    children: nav
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login')
  }
]

const router = new VueRouter({
  routes
})

router.beforeEach((to, from, next) => {
  if (to.name !== 'Login' && !getToken()) {
    next({name: 'Login'})
  } else {
    next()
  }
})

export default router
