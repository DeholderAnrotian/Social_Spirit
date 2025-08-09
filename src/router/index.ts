import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/library',
      name: 'EventLibrary',
      component: () => import('../views/EventLibrary.vue'),
    },
    {
      path: '/event/:id',
      name: 'EventDetail',
      component: () => import('../views/EventDetail.vue'),
      props: true
    },
    {
      path: '/about',
      name: 'AboutUs',
      component: () => import('../views/AboutUs.vue'),
    },
  ],
})

export default router
