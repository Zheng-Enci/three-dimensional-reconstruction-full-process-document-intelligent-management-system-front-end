import axios from 'axios'

export const authApi = axios.create({
  baseURL: 'http://10.0.48.168:7001/api/v1/students',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  timeout: 10000
})

authApi.interceptors.response.use(
  (response) => {
    const { code, message, data } = response.data
    if (code === 200) {
      return { success: true, data, message } as any
    } else {
      return { success: false, message, data: null } as any
    }
  },
  (error) => {
    const errorMessage = error.response?.data?.message || '请求失败'
    return Promise.reject({ success: false, message: errorMessage })
  }
)

fileApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`
    }
    if (token && !config.headers.token) {
      config.headers.token = token
    }
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type']
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

fileApi.interceptors.response.use(
  (response) => {
    if (response.config.responseType === 'blob') {
      return response
    }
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

