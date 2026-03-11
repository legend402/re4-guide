import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/chapters',
    name: 'Chapters',
    component: () => import('../views/Chapters.vue')
  },
  {
    path: '/chapters/:chapterNum',
    name: 'ChapterDetail',
    component: () => import('../views/ChapterDetail.vue')
  },
  {
    path: '/bosses',
    name: 'Bosses',
    component: () => import('../views/Bosses.vue')
  },
  {
    path: '/puzzles',
    name: 'Puzzles',
    component: () => import('../views/Puzzles.vue')
  },
  {
    path: '/weapons',
    name: 'Weapons',
    component: () => import('../views/Weapons.vue')
  },
  {
    path: '/treasures',
    name: 'Treasures',
    component: () => import('../views/Treasures.vue')
  },
  {
    path: '/dolls',
    name: 'Dolls',
    component: () => import('../views/Dolls.vue')
  },
  {
    path: '/requests',
    name: 'Requests',
    component: () => import('../views/Requests.vue')
  },
  {
    path: '/flow',
    name: 'FlowChart',
    component: () => import('../views/FlowChart.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
