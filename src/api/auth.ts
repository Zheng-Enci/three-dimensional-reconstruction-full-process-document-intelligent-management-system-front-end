import axios from 'axios'

const api = axios.create({
  baseURL: 'http://10.0.48.241:8080/api', // 使用相对路径，通过Vite代理转发
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    const { code, message, data } = response.data
    if (code === 200) {
      return { success: true, data, message } as any
    } else {
      return { success: false, message, data: null } as any
    }
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    const errorMessage = error.response?.data?.message || '请求失败'
    return Promise.reject({ success: false, message: errorMessage })
  }
)

export const login = (studentId: string, password: string) => {
  return api.post('/users/login', { studentId, password })
}

export const register = (name: string, studentId: string, password: string) => {
  return api.post('/users', { name, studentId, password })
}

export const getUserName = (token: string) => {
  return api.get(`/users/name/${token}`)
}

export const verifyToken = (token: string) => {
  return api.get(`/users/verifyToken/${token}`)
}

export const uploadVideoZipFile = (formData: FormData) => {
  return api.post('/videoZipFile', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    timeout: 300000
  })
}
