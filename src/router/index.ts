import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: () => import ('@/views/Home.vue')
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import ('@/views/Search.vue')
  },
  {
    path: '/details',
    name: 'Details',
    component: () => import ('@/views/Details.vue')
  },
  {
    path: '/message',
    name: 'Message',
    component: () => import ('@/views/Message.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
