import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/HomePage.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginPage.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/navigation',
      name: 'Navigation',
      component: () => import('@/views/NavigationPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/video-upload',
      name: 'VideoUpload',
      component: () => import('@/views/VideoUploadPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/video-list',
      name: 'VideoList',
      component: () => import('@/views/VideoListPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/my-tasks',
      name: 'MyTasks',
      component: () => import('@/views/MyTasksPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/reconstruction-collection',
      name: 'ReconstructionCollection',
      component: () => import('@/views/ReconstructionCollectionPage.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const token = localStorage.getItem('token')
  
  if (to.path === '/' && from.path === '/navigation') {
    next()
    return
  }
  
  if (to.meta.requiresAuth === false) {
    if (token && await userStore.isTokenValid(token)) {
      if (to.path === '/' && from.path !== '/navigation') {
        next('/navigation')
      } else {
        next()
      }
    } else {
      next()
    }
  } else {
    if (token && await userStore.isTokenValid(token)) {
      next()
    } else {
      next('/login')
    }
  }
})

export default router
