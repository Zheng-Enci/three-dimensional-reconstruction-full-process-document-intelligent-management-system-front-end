import { fileApi } from '../config'

export interface FramesZipFileInfo {
  studentName: string
  zipFileName: string
  uploadTime: string
  processStudentName: string | null
}

export interface FramesTaskItem {
  id: number
  framesZipFileName: string
  taskStatus: boolean
  receiveTime: string
}

export const getFramesZipFileById = async (id: number) => {
  return fileApi.get<FramesZipFileInfo>(`/framesZipFile/${id}`)
}

export const receiveFramesTask = async (id: number) => {
  return fileApi.get(`/framesZipFile/receiveTask/${id}`)
}

export const getReceivedFramesTasks = async () => {
  return fileApi.get<FramesTaskItem[]>(`/framesZipFile/receivedTasks`)
}

export const downloadFramesTaskFile = async (taskId: number) => {
  try {
    const response = await fileApi.get(`/framesZipFile/download/${taskId}`, {
      responseType: 'blob'
    })
    return { success: true, data: response.data }
  } catch (error: any) {
    if (error.response?.status === 204) {
      return { success: false, message: '文件下载被阻止，请检查浏览器插件' }
    }
    const message = error.response?.data?.message || error.message || '下载帧压缩文件失败'
    return { success: false, message }
  }
}

export const deleteFramesTask = async (taskId: number) => {
  try {
    await fileApi.delete(`/framesZipFile/tasks/${taskId}`)
    return { success: true }
  } catch (error: any) {
    const message = error.response?.data?.message || error.message || '删除帧任务失败'
    return { success: false, message }
  }
}

export const completeFramesTask = async (taskId: number, modelFile: File) => {
  try {
    const formData = new FormData()
    formData.append('taskId', taskId.toString())
    formData.append('file', modelFile)
    
    const response = await fileApi.post('/framesZipFile/completeTask', formData, {
      timeout: 300000
    })
    return { success: true, data: response.data }
  } catch (error: any) {
    const message = error.response?.data?.message || error.message || '完成帧任务失败'
    return { success: false, message }
  }
}

