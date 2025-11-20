import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, register, verifyToken } from '@/api'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const userName = ref<string | null>(localStorage.getItem('userName'))
  const userInfo = ref<any>(null)

  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const setUserName = (name: string) => {
    userName.value = name
    localStorage.setItem('userName', name)
  }

  const clearToken = () => {
    token.value = null
    userName.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
  }

  const initUserName = async () => {
    if (token.value) {
      const savedName = localStorage.getItem('userName')
      if (savedName) {
        setUserName(savedName)
      } else {
        setUserName('用户')
      }
    }
  }

  const isTokenValid = async (tokenValue?: string): Promise<boolean> => {
    const tokenToCheck = tokenValue || token.value
    if (!tokenToCheck) return false
    
    try {
      const verifyResponse = await verifyToken(tokenToCheck) as any
      return verifyResponse.success && verifyResponse.data === true
    } catch {
      return false
    }
  }

  const loginUser = async (studentId: string, password: string) => {
    try {
      const response = await login(studentId, password) as any
      if (response.success && response.data) {
        const { token, name } = response.data
        setToken(token)
        setUserName(name || '用户')
        return { success: true }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.message || '登录失败，请检查网络连接' }
    }
  }

  const registerUser = async (name: string, studentId: string, password: string) => {
    try {
      const response = await register(name, studentId, password) as any
      if (response.success) {
        return { success: true }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.message || '注册失败，请检查网络连接' }
    }
  }

  return {
    token,
    userName,
    userInfo,
    setToken,
    setUserName,
    clearToken,
    initUserName,
    isTokenValid,
    loginUser,
    registerUser
  }
})
