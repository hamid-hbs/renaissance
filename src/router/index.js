import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/programme',
    name: 'Program',
    component: () => import('../views/Program.vue')
  },
  {
    path: '/equipe',
    name: 'Team',
    component: () => import('../views/Team.vue')
  },
  {
    path: '/actualites',
    name: 'News',
    component: () => import('../views/News.vue')
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router