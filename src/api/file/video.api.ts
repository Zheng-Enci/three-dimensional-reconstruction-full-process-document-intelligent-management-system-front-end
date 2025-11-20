import { fileApi } from '../config'

export const uploadVideoZipFile = (formData: FormData) => {
  return fileApi.post('/videoZipFile', formData, {
    timeout: 300000
  })
}

export const getAllVideoZipFiles = () => {
  return fileApi.get('/videoZipFile/public/all')
}

export const downloadVideoZipFile = async (zipFileName: string) => {
  try {
    const token = localStorage.getItem('token')
    const baseURL = 'http://10.0.48.241:8080/api'
    const url = `${baseURL}/videoZipFile/download?videoZipFileName=${encodeURIComponent(zipFileName)}`
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'token': token || '',
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/octet-stream',
        'Cache-Control': 'no-cache'
      },
      credentials: 'same-origin'
    })
    
    if (response.status === 204) {
      return { success: false, message: '下载可能被浏览器插件拦截，请禁用迅雷等下载插件后重试，或使用浏览器直接访问下载链接', status: 204 }
    }
    
    if (!response.ok) {
      const errorText = await response.text()
      let errorMessage = '下载文件失败'
      try {
        const errorData = JSON.parse(errorText)
        errorMessage = errorData.message || errorMessage
      } catch {
        errorMessage = errorText || errorMessage
      }
      return { success: false, message: errorMessage }
    }
    
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const errorData = await response.json()
      return { success: false, message: errorData.message || '下载文件失败' }
    }
    
    const blob = await response.blob()
    
    if (blob.size === 0) {
      return { success: false, message: '下载的文件为空，可能被浏览器插件拦截' }
    }
    
    return { success: true, data: blob }
  } catch (error: any) {
    if (error.message?.includes('fetch') || error.message?.includes('network')) {
      return { success: false, message: '网络请求失败，请检查网络连接' }
    }
    return { success: false, message: error.message || '下载文件失败' }
  }
}

export const acceptVideoZipFileTask = async (zipFileName: string) => {
  const token = localStorage.getItem('token')
  return fileApi.post(`/videoZipFile/accept-task?videoZipFileName=${encodeURIComponent(zipFileName)}`, {}, {
    headers: {
      'Content-Type': 'application/json',
      'token': token || ''
    }
  })
}

export const getMyTasks = () => {
  return fileApi.get('/videoZipFile/tasks')
}

export const deleteTask = async (taskId: number) => {
  const token = localStorage.getItem('token')
  return fileApi.delete(`/videoZipFile/tasks?taskId=${taskId}`, {
    headers: {
      'Content-Type': 'application/json',
      'token': token || ''
    }
  })
}

export const completeTask = async (taskId: number, framesZipFile: File) => {
  const formData = new FormData()
  formData.append('taskId', taskId.toString())
  formData.append('framesZipFile', framesZipFile)
  
  return fileApi.post('/videoZipFile/complete-task', formData, {
    timeout: 300000
  })
}

