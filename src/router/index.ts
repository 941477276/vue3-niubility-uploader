import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'
import Start from '@/views/Start.vue'
import Demo from '@/views/Demo.vue'
import Api from '@/views/Api.vue'

const routes = [
  {
    path: '/',
    redirect: '/start',
  },
  {
    path: '/start',
    name: 'Start',
    component: Start
  },
  {
    path: '/demo',
    name: 'Demo',
    component: Demo
  },
  {
    path: '/api',
    name: 'Api',
    component: Api
  }
]

const router = createRouter({
  // history: createWebHistory(import.meta.env.BASE_URL),
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: function () {
    return {
      selector: 'body',
      offset: {
        x: 0,
        y: 0
      },
      behavior: 'smooth'
    }
  }
})

export default router
