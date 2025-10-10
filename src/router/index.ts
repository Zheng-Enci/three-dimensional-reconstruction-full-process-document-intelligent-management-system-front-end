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
      path: '/register',
      name: 'Register',
      component: () => import('@/views/RegisterPage.vue'),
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
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const token = localStorage.getItem('token')
  
  if (to.meta.requiresAuth === false) {
    if (token && await userStore.isTokenValid(token)) {
      next('/navigation')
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
