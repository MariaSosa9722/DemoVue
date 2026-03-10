import { createRouter, createWebHistory } from 'vue-router'
import EntrenadoresList from '../pages/EntrenadoresList.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: EntrenadoresList
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router