import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, register, getUserName, verifyToken } from '@/api/auth'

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
      try {
        const nameResponse = await getUserName(token.value) as any
        if (nameResponse.success && nameResponse.data) {
          setUserName(nameResponse.data)
        } else {
          try {
            const payload = JSON.parse(atob(token.value.split('.')[1]))
            if (payload.name) {
              setUserName(payload.name)
            } else {
              setUserName('用户')
            }
          } catch {
            setUserName('用户')
          }
        }
      } catch (error) {
        try {
          const payload = JSON.parse(atob(token.value.split('.')[1]))
          if (payload.name) {
            setUserName(payload.name)
          } else {
            setUserName('用户')
          }
        } catch {
          setUserName('用户')
        }
      }
    }
  }

  const isTokenValid = async (tokenValue?: string): Promise<boolean> => {
    const tokenToCheck = tokenValue || token.value
    if (!tokenToCheck) return false
    
    try {
      const verifyResponse = await verifyToken(tokenToCheck) as any
      return verifyResponse.success
    } catch {
      try {
        const payload = JSON.parse(atob(tokenToCheck.split('.')[1]))
        const currentTime = Math.floor(Date.now() / 1000)
        return payload.exp > currentTime
      } catch {
        return false
      }
    }
  }

  const loginUser = async (studentId: string, password: string) => {
    try {
      const response = await login(studentId, password) as any
      if (response.success) {
        setToken(response.data)
        try {
          const nameResponse = await getUserName(response.data) as any
          if (nameResponse.success && nameResponse.data) {
            setUserName(nameResponse.data)
          } else {
            try {
              const payload = JSON.parse(atob(response.data.split('.')[1]))
              if (payload.name) {
                setUserName(payload.name)
              } else {
                setUserName('用户')
              }
            } catch {
              setUserName('用户')
            }
          }
        } catch (error) {
          try {
            const payload = JSON.parse(atob(response.data.split('.')[1]))
            if (payload.name) {
              setUserName(payload.name)
            } else {
              setUserName('用户')
            }
          } catch {
            setUserName('用户')
          }
        }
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
