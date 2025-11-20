<template>
  <div class="my-tasks-container">
    <div class="tasks-header">
      <div class="header-left">
        <el-button 
          type="primary" 
          :icon="ArrowLeft" 
          @click="goBack"
          class="back-button"
        >
          返回导航页
        </el-button>
        <h1>我的任务</h1>
      </div>
      <div class="header-right">
        <span class="user-name">{{ userStore.userName || '用户' }}</span>
        <span class="theme-status">{{ isDark ? '黑夜模式' : '白天模式' }}</span>
        <img 
          src="/src/assets/AiWorkShop_icon.png" 
          alt="AI工坊 主题切换" 
          @click="toggleTheme"
          class="theme-toggle-icon"
          title="点击切换主题"
        />
      </div>
    </div>
    
    <div class="tasks-content">
      <div class="tasks-card">
        <div class="tasks-title">
          <el-icon size="40" class="tasks-icon"><List /></el-icon>
          <h2>任务列表</h2>
          <el-button 
            type="primary" 
            @click="refreshTasks"
            :loading="loading"
            :icon="Refresh"
            class="refresh-button"
          >
            刷新列表
          </el-button>
        </div>
        
        <div class="task-type-section">
          <el-button 
            :type="activeTaskType === 'video' ? 'primary' : ''"
            @click="switchTaskType('video')"
            class="task-type-button"
            :class="{ 'active-task-type': activeTaskType === 'video' }"
          >
            <el-icon v-if="activeTaskType === 'video'"><Check /></el-icon>
            抽帧任务
          </el-button>
          <el-button 
            :type="activeTaskType === 'image' ? 'primary' : ''"
            @click="switchTaskType('image')"
            class="task-type-button"
            :class="{ 'active-task-type': activeTaskType === 'image' }"
          >
            <el-icon v-if="activeTaskType === 'image'"><Check /></el-icon>
            模型重建任务
          </el-button>
        </div>
        
        <div class="current-task-type-display">
          <el-icon class="type-icon"><Document /></el-icon>
          <span class="type-label">当前查看：</span>
          <el-tag :type="activeTaskType === 'video' ? 'success' : 'info'" class="type-tag">
            {{ getTaskTypeName(activeTaskType) }}
          </el-tag>
        </div>
        
        <div class="search-filter-section">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索任务文件名"
            clearable
            class="search-input"
            :prefix-icon="Search"
          />
          <el-select
            v-model="statusFilter"
            placeholder="筛选任务状态"
            clearable
            class="filter-select"
          >
            <el-option label="全部" value="" />
            <el-option label="已完成" value="completed" />
            <el-option label="未完成" value="pending" />
          </el-select>
          <el-select
            v-model="sortOrder"
            placeholder="排序方式"
            class="sort-select"
          >
            <el-option label="最新优先" value="desc" />
            <el-option label="最早优先" value="asc" />
          </el-select>
        </div>
        
        <div v-loading="loading" class="table-container">
          <el-table 
            :data="filteredTaskList" 
            style="width: 100%"
            :empty-text="emptyText"
            class="task-table dark-mode-table"
            :table-layout="'auto'"
          >
            <el-table-column prop="fileName" label="文件名称" min-width="200" />
            <el-table-column prop="receiveTime" label="接收时间" width="160">
              <template #default="{ row }">
                <div class="time-cell">
                  <span class="time-date">{{ formatDate(row.receiveTime) }}</span>
                  <span class="time-clock">{{ formatTime(row.receiveTime) }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="taskStatus" label="任务状态" width="120">
              <template #default="{ row }">
                <el-tag :type="row.taskStatus ? 'success' : 'warning'" size="large">
                  {{ row.taskStatus ? '已完成' : '未完成' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column v-if="isVideoTaskType" label="操作" width="280" fixed="right">
              <template #default="{ row }">
                <el-button 
                  type="primary" 
                  :icon="Download" 
                  @click="handleDownload(row.fileName)"
                  size="small"
                  class="download-button"
                >
                  下载
                </el-button>
                <el-button 
                  v-if="!row.taskStatus"
                  type="success" 
                  :icon="Upload" 
                  @click="handleCompleteTaskClick(row.id)"
                  size="small"
                  :loading="completingTaskId === row.id"
                  class="complete-button"
                >
                  完成任务
                </el-button>
                <el-button 
                  v-if="!row.taskStatus"
                  type="danger" 
                  :icon="Delete" 
                  @click="handleDelete(row.id)"
                  size="small"
                  class="delete-button"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
            <el-table-column v-else-if="isImageTaskType" label="任务操作" width="360" fixed="right">
              <template #default="{ row }">
                <el-button 
                  type="primary" 
                  :icon="Download" 
                  size="small"
                  class="download-button"
                  @click="handleDownloadFramesTask(row.id, row.fileName)"
                >
                  下载
                </el-button>
                <el-button 
                  v-if="!row.taskStatus"
                  type="success" 
                  :icon="Upload" 
                  size="small"
                  class="complete-button"
                  @click="handleCompleteTaskClick(row.id)"
                  :loading="completingTaskId === row.id"
                >
                  完成任务
                </el-button>
                <el-button 
                  v-if="!row.taskStatus"
                  type="danger" 
                  :icon="Delete" 
                  size="small"
                  class="delete-button"
                  @click="handleDelete(row.id)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
            <el-table-column v-else label="任务操作" width="200" fixed="right">
              <template #default>
                <span class="readonly-text">当前任务类型仅支持查看</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        
        <div v-if="errorMessage" class="error-section">
          <el-alert
            :title="errorMessage"
            type="error"
            show-icon
            :closable="false"
          />
        </div>
      </div>
    </div>
    <input
      ref="fileInputRef"
      type="file"
      accept=".zip,.rar,.7z,.gz,.tar,.bz2"
      style="display: none"
      @change="handleFileSelected"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, List, Refresh, Download, Search, Check, Document, Delete, Upload } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'
import { getMyTasks, downloadVideoZipFile, deleteTask, completeTask } from '@/api/file.api'
import { getReceivedFramesTasks, type FramesTaskItem, downloadFramesTaskFile, deleteFramesTask, completeFramesTask } from '@/api/file/frames.api'

interface Task {
  id: number
  fileName: string
  receiveTime: string
  taskStatus: boolean
}

const router = useRouter()
const userStore = useUserStore()
const { isDark, toggleTheme } = useTheme()

const loading = ref(false)
const taskList = ref<Task[]>([])
const errorMessage = ref('')
const emptyText = ref('暂无数据')
const searchKeyword = ref('')
const statusFilter = ref('')
const sortOrder = ref('desc')
const activeTaskType = ref('video')
const completingTaskId = ref<number | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null)
const currentTaskId = ref<number | null>(null)
const isVideoTaskType = computed(() => activeTaskType.value === 'video')
const isImageTaskType = computed(() => activeTaskType.value === 'image')

const filteredTaskList = computed(() => {
  let result = taskList.value
  
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(item => 
      item.fileName.toLowerCase().includes(keyword)
    )
  }
  
  if (statusFilter.value === 'completed') {
    result = result.filter(item => item.taskStatus === true)
  } else if (statusFilter.value === 'pending') {
    result = result.filter(item => item.taskStatus === false)
  }
  
  result = [...result].sort((a, b) => {
    const dateA = new Date(a.receiveTime).getTime()
    const dateB = new Date(b.receiveTime).getTime()
    if (sortOrder.value === 'desc') {
      return dateB - dateA
    } else {
      return dateA - dateB
    }
  })
  
  return result
})

const goBack = () => {
  router.push('/navigation')
}

const getTaskTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    video: '抽帧任务',
    image: '模型重建任务'
  }
  return typeMap[type] || '未知任务类型'
}

const loadVideoTasks = async (): Promise<Task[]> => {
  const response = await getMyTasks() as any
  if (response.success && response.data) {
    return response.data as Task[]
  }
  throw new Error(response.message || '获取任务列表失败')
}

const normalizeFramesTasks = (tasks: FramesTaskItem[]): Task[] => {
  return tasks.map(item => ({
    id: item.id,
    fileName: item.framesZipFileName,
    receiveTime: item.receiveTime,
    taskStatus: item.taskStatus
  }))
}

const loadFramesTasks = async (): Promise<Task[]> => {
  const response = await getReceivedFramesTasks() as any
  if (response.success && Array.isArray(response.data)) {
    return normalizeFramesTasks(response.data as FramesTaskItem[])
  }
  throw new Error(response.message || '获取模型重建任务失败')
}

const taskLoaders: Record<string, () => Promise<Task[]>> = {
  video: loadVideoTasks,
  image: loadFramesTasks
}

const loadTasks = async () => {
  loading.value = true
  errorMessage.value = ''
  emptyText.value = '加载中...'
  try {
    const loader = taskLoaders[activeTaskType.value]
    if (!loader) {
      taskList.value = []
      emptyText.value = '该任务类型接口暂未实现'
      ElMessage.warning('当前任务类型暂不支持查看')
      return
    }
    const tasks = await loader()
    taskList.value = tasks
    if (tasks.length > 0) {
      ElMessage.success(`获取${getTaskTypeName(activeTaskType.value)}成功`)
    } else {
      ElMessage.info(`暂无${getTaskTypeName(activeTaskType.value)}`)
    }
  } catch (error: any) {
    const message = error.message || '加载任务列表时发生错误'
    errorMessage.value = message
    taskList.value = []
    ElMessage.error(message)
  } finally {
    loading.value = false
    if (emptyText.value === '加载中...') {
      emptyText.value = '暂无数据'
    }
  }
}

const refreshTasks = () => {
  loadTasks()
}

const switchTaskType = (type: string) => {
  activeTaskType.value = type
  taskList.value = []
  errorMessage.value = ''
  loadTasks()
}

const formatDate = (isoString: string) => {
  if (!isoString) return ''
  try {
    const date = new Date(isoString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  } catch {
    return isoString.split('T')[0] || ''
  }
}

const formatTime = (isoString: string) => {
  if (!isoString) return ''
  try {
    const date = new Date(isoString)
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    return `${hours}:${minutes}:${seconds}`
  } catch {
    return isoString.split('T')[1]?.split('.')[0] || ''
  }
}

const handleDownload = async (fileName: string) => {
  try {
    const response = await downloadVideoZipFile(fileName) as any
    
    if (response.status === 204 || response.message?.includes('拦截')) {
      ElMessage.warning('下载可能被浏览器插件拦截，请禁用迅雷等下载插件后重试')
      return
    }
    
    if (!response.success) {
      ElMessage.error(response.message || '下载文件失败')
      return
    }
    
    const blob = response.data
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    ElMessage.success('文件下载成功')
  } catch (error: any) {
    ElMessage.error(error.message || '下载文件失败')
  }
}

const handleDownloadFramesTask = async (taskId: number, fileName: string) => {
  try {
    const response = await downloadFramesTaskFile(taskId) as any
    if (!response.success) {
      ElMessage.error(response.message || '下载帧压缩文件失败')
      return
    }
    const blob = response.data
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName || `frames_task_${taskId}.zip`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    ElMessage.success('帧压缩文件下载成功')
  } catch (error: any) {
    ElMessage.error(error.message || '下载帧压缩文件失败')
  }
}

const handleDelete = async (taskId: number) => {
  try {
    await ElMessageBox.confirm(
      '删除操作不可逆，确定要删除这个任务吗？',
      '确认删除',
      {
        confirmButtonText: '确定删除',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    let response: any = null
    if (isVideoTaskType.value) {
      response = await deleteTask(taskId)
    } else if (isImageTaskType.value) {
      response = await deleteFramesTask(taskId)
    } else {
      ElMessage.warning('当前任务类型不支持删除')
      return
    }
    
    if (response.success) {
      ElMessage.success(response.data || '任务删除成功')
      await loadTasks()
    } else {
      ElMessage.error(response.message || '任务删除失败')
    }
  } catch (error: any) {
    if (error === 'cancel') {
      return
    }
    ElMessage.error(error.message || '删除任务失败')
  }
}

const handleCompleteTaskClick = (taskId: number) => {
  currentTaskId.value = taskId
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
    fileInputRef.value.click()
  }
}

const handleFileSelected = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (!file) {
    return
  }
  
  if (!currentTaskId.value) {
    return
  }
  
  const allowedExtensions = ['.zip', '.rar', '.7z', '.gz', '.tar', '.bz2']
  const fileName = file.name.toLowerCase()
  const isValidFormat = allowedExtensions.some(ext => fileName.endsWith(ext))
  
  if (!isValidFormat) {
    ElMessage.error('文件格式不正确，请上传压缩包文件（zip、rar、7z、gz、tar、bz2）')
    if (fileInputRef.value) {
      fileInputRef.value.value = ''
    }
    return
  }
  
  const maxSize = 2 * 1024 * 1024 * 1024
  if (file.size > maxSize) {
    ElMessage.error('文件大小超过2GB限制')
    if (fileInputRef.value) {
      fileInputRef.value.value = ''
    }
    return
  }
  
  try {
    await ElMessageBox.confirm(
      '确定要完成这个任务吗？完成后任务状态将无法撤销！',
      '确认完成任务',
      {
        confirmButtonText: '确定完成',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    await handleCompleteTask(currentTaskId.value, file)
  } catch (error: any) {
    if (error === 'cancel') {
      if (fileInputRef.value) {
        fileInputRef.value.value = ''
      }
      return
    }
    ElMessage.error(error.message || '完成任务失败')
  } finally {
    if (fileInputRef.value) {
      fileInputRef.value.value = ''
    }
    currentTaskId.value = null
  }
}

const handleCompleteTask = async (taskId: number, file: File) => {
  completingTaskId.value = taskId
  
  try {
    let response: any = null
    if (isVideoTaskType.value) {
      response = await completeTask(taskId, file) as any
    } else if (isImageTaskType.value) {
      response = await completeFramesTask(taskId, file) as any
    } else {
      ElMessage.warning('当前任务类型不支持完成任务')
      return
    }
    
    if (response.success) {
      ElMessage.success(response.data || '任务完成成功')
      await loadTasks()
    } else {
      ElMessage.error(response.message || '任务完成失败')
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || '任务完成失败'
    ElMessage.error(errorMessage)
  } finally {
    completingTaskId.value = null
  }
}

onMounted(() => {
  loadTasks()
})
</script>

<style scoped>
:root {
  --rc-bg-primary: #fdf6e3;
  --rc-bg-secondary: #faf8f0;
  --rc-bg-tertiary: #f5f5dc;
  --rc-text-primary: #0d0d0d;
  --rc-text-secondary: #e0e0e0;
  --rc-theme-primary: #4a5fc7;
  --rc-theme-secondary: #5d3d7a;
  --rc-theme-hover: rgba(102, 126, 234, 0.1);
  --rc-border-light: rgba(102, 126, 234, 0.2);
  --rc-border-medium: rgba(102, 126, 234, 0.3);
  --rc-shadow-light: rgba(0, 0, 0, 0.1);
  --rc-shadow-medium: rgba(0, 0, 0, 0.3);
  --rc-header-bg: rgba(255, 255, 255, 0.9);
  --rc-header-border: rgba(0, 0, 0, 0.1);
  --rc-card-border: rgba(255, 255, 255, 0.2);
  --rc-table-bg: rgba(255, 255, 255, 0.95);
  --rc-table-row-bg: rgba(255, 255, 255, 0.98);
  --rc-table-text: #0d0d0d;
  --rc-input-bg: rgba(255, 255, 255, 0.95);
  --rc-search-bg: rgba(102, 126, 234, 0.05);
  --rc-gradient-1: rgba(255, 240, 245, 0.4);
  --rc-gradient-2: rgba(255, 250, 240, 0.3);
  --rc-gradient-3: rgba(245, 255, 250, 0.25);
  --rc-grid-1: rgba(102, 126, 234, 0.015);
  --rc-grid-2: rgba(118, 75, 162, 0.015);
}

html.dark {
  --rc-bg-primary: #050510;
  --rc-bg-secondary: #0a0e27;
  --rc-bg-tertiary: #1a1f3a;
  --rc-text-primary: #e0e0e0;
  --rc-text-secondary: #ffffff;
  --rc-theme-primary: #81c784;
  --rc-theme-secondary: #4caf50;
  --rc-theme-hover: rgba(129, 199, 132, 0.15);
  --rc-border-light: rgba(129, 199, 132, 0.2);
  --rc-border-medium: rgba(129, 199, 132, 0.3);
  --rc-shadow-light: rgba(0, 0, 0, 0.3);
  --rc-shadow-medium: rgba(0, 0, 0, 0.4);
  --rc-header-bg: rgba(26, 26, 46, 0.9);
  --rc-header-border: rgba(255, 255, 255, 0.1);
  --rc-card-border: rgba(255, 255, 255, 0.1);
  --rc-table-bg: rgba(20, 26, 44, 0.92);
  --rc-table-row-bg: rgba(28, 36, 58, 0.92);
  --rc-table-text: #ffffff;
  --rc-input-bg: rgba(30, 35, 48, 0.95);
  --rc-search-bg: rgba(129, 199, 132, 0.05);
  --rc-gradient-1: rgba(147, 255, 250, 0.4);
  --rc-gradient-2: rgba(111, 82, 255, 0.4);
  --rc-gradient-3: rgba(144, 238, 144, 0.3);
  --rc-grid-1: rgba(147, 255, 250, 0.06);
  --rc-grid-2: rgba(111, 82, 255, 0.06);
}

.my-tasks-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #fdf6e3;
}

.my-tasks-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 30%, rgba(255, 240, 245, 0.4) 0%, transparent 60%),
    radial-gradient(circle at 80% 70%, rgba(255, 250, 240, 0.3) 0%, transparent 60%),
    radial-gradient(circle at 50% 50%, rgba(245, 255, 250, 0.25) 0%, transparent 70%),
    linear-gradient(135deg, #fdf6e3 0%, #faf8f0 50%, #f5f5dc 100%);
  background-size: 300% 300%;
  animation: gradientShift 25s ease infinite;
  z-index: 0;
}

html.dark .my-tasks-container {
  background: #050510;
}

html.dark .my-tasks-container::before {
  background: 
    radial-gradient(circle at 20% 30%, rgba(147, 255, 250, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(111, 82, 255, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 40% 50%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #050510 0%, #0a0e27 50%, #1a1f3a 100%);
}

.my-tasks-container::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 20px,
      rgba(102, 126, 234, 0.015) 20px,
      rgba(102, 126, 234, 0.015) 21px
    ),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 20px,
      rgba(118, 75, 162, 0.015) 20px,
      rgba(118, 75, 162, 0.015) 21px
    );
  background-size: 60px 60px, 60px 60px;
  opacity: 0.6;
  z-index: 0;
}

html.dark .my-tasks-container::after {
  background-image: 
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(147, 255, 250, 0.06) 2px,
      rgba(147, 255, 250, 0.06) 4px
    ),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 2px,
      rgba(111, 82, 255, 0.06) 2px,
      rgba(111, 82, 255, 0.06) 4px
    );
  background-size: 40px 40px, 40px 40px;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  33% { background-position: 100% 50%; }
  66% { background-position: 100% 100%; }
}

.tasks-header {
  position: relative;
  z-index: 10;
  background: var(--rc-header-bg);
  backdrop-filter: blur(20px);
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--rc-header-border);
  box-shadow: 0 2px 20px var(--rc-shadow-light);
  transition: all 0.3s ease;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.back-button {
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  color: white !important;
  border-radius: 16px !important;
  padding: 14px 24px !important;
  font-weight: 600 !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 8px 25px rgba(74, 95, 199, 0.5),
              0 0 15px rgba(74, 95, 199, 0.3) !important;
}

.back-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.back-button:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.back-button:hover::before {
  width: 300px;
  height: 300px;
}

.header-left h1 {
  color: #0d0d0d;
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .header-left h1 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .header-left h1 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .header-left h1 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.header-right {
  display: flex;
  gap: 20px;
  align-items: center;
}

.theme-status {
  color: #2c3e50;
  font-size: 14px;
  font-weight: 600;
  padding: 10px 16px;
  background: rgba(102, 126, 234, 0.1);
  border-radius: 12px;
  border: 1px solid rgba(102, 126, 234, 0.2);
  transition: all 0.3s ease;
}

html.dark .theme-status {
  color: #e0e0e0;
  background: rgba(129, 199, 132, 0.1);
  border: 1px solid rgba(129, 199, 132, 0.2);
}

.user-name {
  color: white !important;
  font-size: 16px;
  font-weight: 600;
  padding: 10px 20px;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 15px rgba(74, 95, 199, 0.4);
}

html.dark .user-name {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.3);
}

.theme-toggle-icon {
  width: 50px;
  height: 50px;
  cursor: pointer;
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  transition: all 0.3s ease;
}

html.dark .theme-toggle-icon {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
}

.theme-toggle-icon:hover {
  transform: translateY(-3px) scale(1.05);
}

html.dark .theme-toggle-icon:hover {
}

.tasks-content {
  position: relative;
  z-index: 10;
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.tasks-card {
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  border: 1px solid var(--rc-card-border);
  transition: all 0.3s ease;
}

.tasks-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}

.tasks-title {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--rc-border-light);
}

html.dark .tasks-title {
  border-bottom-color: rgba(129, 199, 132, 0.2);
}

.tasks-icon {
  color: #667eea;
}

html.dark .tasks-icon {
  color: #81c784;
}

.refresh-button {
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  border-radius: 16px !important;
  padding: 12px 24px !important;
  font-weight: 600 !important;
  color: white !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 8px 25px rgba(74, 95, 199, 0.5),
              0 0 15px rgba(74, 95, 199, 0.3) !important;
}

.refresh-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.refresh-button:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.refresh-button:hover::before {
  width: 300px;
  height: 300px;
}

html.dark .refresh-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4),
              0 0 15px rgba(129, 199, 132, 0.2) !important;
}

html.dark .refresh-button:hover {
  box-shadow: 0 12px 35px rgba(129, 199, 132, 0.5),
              0 0 25px rgba(129, 199, 132, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.tasks-title h2 {
  flex: 1;
  color: #0d0d0d;
  font-size: 28px;
  font-weight: 700;
  margin: 0;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .tasks-title h2 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .tasks-title h2 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .tasks-title h2 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.table-container {
  margin: 20px 0;
}

:deep(.task-table) {
  background: var(--rc-table-bg);
  border-radius: 12px;
}

:deep(.task-table .el-table__empty-text) {
  color: #0d0d0d !important;
}

html.dark :deep(.task-table) {
  background: rgba(20, 26, 44, 0.92) !important;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

html.dark :deep(.task-table .el-table__header-wrapper),
html.dark :deep(.task-table .el-table__inner-wrapper),
html.dark :deep(.task-table .el-table__header) {
  background: rgba(28, 36, 58, 0.92) !important;
}

html.dark :deep(.task-table .el-table__empty-text) {
  color: #ffffff !important;
}

:deep(.el-table tr) {
  background-color: transparent !important;
}

html.dark :deep(.el-table tr) {
  background-color: transparent !important;
}

:deep(.el-table__header) {
  background: transparent;
}

html.dark :deep(.el-table__header) {
  background: rgba(28, 36, 58, 0.92) !important;
  border-bottom: 2px solid var(--rc-border-medium);
}

:deep(.el-table__header th) {
  background: transparent !important;
  color: #0d0d0d !important;
  font-weight: 600;
  border-bottom: 2px solid rgba(102, 126, 234, 0.2);
}

html.dark :deep(.el-table__header th) {
  color: #ffffff !important;
  background: rgba(28, 36, 58, 0.92) !important;
  border-bottom: 2px solid var(--rc-border-medium);
}

:deep(.el-table__body tr) {
  background: var(--rc-table-row-bg);
  transition: all 0.3s ease;
}

html.dark :deep(.el-table__body tr) {
  background: var(--rc-table-row-bg) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}

:deep(.el-table__body tr:hover) {
  background: var(--rc-theme-hover);
  transform: scale(1.01);
  box-shadow: 0 4px 15px var(--rc-shadow-light);
}

html.dark :deep(.el-table__body tr:hover) {
  background: rgba(129, 199, 132, 0.2) !important;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.35);
}

:deep(.el-table__body td) {
  color: #0d0d0d !important;
  border-bottom: 1px solid var(--rc-border-light);
}

html.dark :deep(.el-table__body td) {
  background-color: var(--rc-table-row-bg) !important;
  color: var(--rc-table-text) !important;
  border-bottom-color: rgba(255, 255, 255, 0.05);
}

html.dark :deep(.el-table__body-wrapper),
html.dark :deep(.el-table__body),
html.dark :deep(.el-table__row),
html.dark :deep(.el-table__cell) {
  background: var(--rc-table-row-bg) !important;
}

html.dark :deep(.el-table__row td) {
  background-color: var(--rc-table-row-bg) !important;
  color: var(--rc-table-text) !important;
}

:deep(.el-table__cell .cell) {
  color: #0d0d0d !important;
}

html.dark :deep(.el-table__cell .cell) {
  color: var(--rc-table-text) !important;
}

.error-section {
  margin-top: 20px;
}

.download-button {
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 8px 16px !important;
  font-weight: 600 !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 4px 15px rgba(74, 95, 199, 0.35),
              0 0 10px rgba(74, 95, 199, 0.2) !important;
}

.download-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.download-button:hover {
  transform: translateY(-2px) scale(1.02) !important;
  box-shadow: 0 8px 20px rgba(74, 95, 199, 0.45),
              0 0 18px rgba(74, 95, 199, 0.3) !important;
}

.download-button:hover::before {
  width: 200px;
  height: 200px;
}

html.dark .download-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.4),
              0 0 10px rgba(129, 199, 132, 0.2) !important;
}

html.dark .download-button:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.5),
              0 0 20px rgba(129, 199, 132, 0.3),
              0 3px 8px rgba(0, 0, 0, 0.2) !important;
}

.time-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
  white-space: nowrap;
}

.time-date {
  color: #2c3e50;
  font-size: 13px;
  font-weight: 600;
}

html.dark .time-date {
  color: #000000;
}

.time-clock {
  color: #7f8c8d;
  font-size: 12px;
}

html.dark .time-clock {
  color: #000000;
}

.delete-button {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%) !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 8px 16px !important;
  font-weight: 600 !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 4px 15px rgba(231, 76, 60, 0.4),
              0 0 10px rgba(231, 76, 60, 0.2) !important;
  margin-left: 8px;
}

.delete-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.delete-button:hover {
  transform: translateY(-2px) scale(1.05) !important;
  box-shadow: 0 8px 25px rgba(231, 76, 60, 0.5),
              0 0 20px rgba(231, 76, 60, 0.3),
              0 3px 8px rgba(0, 0, 0, 0.2) !important;
}

.delete-button:hover::before {
  width: 200px;
  height: 200px;
}

.complete-button {
  background: linear-gradient(135deg, #67c23a 0%, #5daf34 100%) !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 8px 16px !important;
  font-weight: 600 !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 4px 15px rgba(103, 194, 58, 0.4),
              0 0 10px rgba(103, 194, 58, 0.2) !important;
  margin-left: 8px;
}

.complete-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.complete-button:hover {
  transform: translateY(-2px) scale(1.05) !important;
  box-shadow: 0 8px 25px rgba(103, 194, 58, 0.5),
              0 0 20px rgba(103, 194, 58, 0.3),
              0 3px 8px rgba(0, 0, 0, 0.2) !important;
}

.complete-button:hover::before {
  width: 200px;
  height: 200px;
}

.readonly-text {
  display: inline-block;
  color: #7f8c8d;
  font-size: 13px;
  line-height: 20px;
}

html.dark .readonly-text {
  color: #bdc3c7;
}

html.dark .complete-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.4),
              0 0 10px rgba(129, 199, 132, 0.2) !important;
}

html.dark .complete-button:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.5),
              0 0 20px rgba(129, 199, 132, 0.3),
              0 3px 8px rgba(0, 0, 0, 0.2) !important;
}

.task-type-section {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  padding: 20px;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(102, 126, 234, 0.2);
  flex-wrap: wrap;
}

html.dark .task-type-section {
  background: rgba(129, 199, 132, 0.05);
  border: 1px solid rgba(129, 199, 132, 0.2);
}

.task-type-button {
  flex: 1;
  min-width: 150px;
  padding: 12px 24px !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
}

html.dark .task-type-button {
  background: rgba(255, 255, 255, 0.05) !important;
  color: #e0e0e0 !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
}

.task-type-button:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2) !important;
}

html.dark .task-type-button:hover {
  background: rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 4px 12px rgba(129, 199, 132, 0.2) !important;
}

.task-type-button.active-task-type {
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  color: white !important;
  border: none !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 16px rgba(74, 95, 199, 0.4) !important;
}

html.dark .task-type-button.active-task-type {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 6px 16px rgba(129, 199, 132, 0.4) !important;
}

.task-type-button.active-task-type .el-icon {
  margin-right: 6px;
  animation: checkBounce 0.3s ease;
}

@keyframes checkBounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.current-task-type-display {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding: 16px 24px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-radius: 16px;
  border: 2px solid rgba(102, 126, 234, 0.3);
}

html.dark .current-task-type-display {
  background: linear-gradient(135deg, rgba(129, 199, 132, 0.1) 0%, rgba(76, 175, 80, 0.1) 100%);
  border-color: rgba(129, 199, 132, 0.3);
}

.type-icon {
  color: #667eea;
  font-size: 24px;
  animation: pulse 2s ease-in-out infinite;
}

html.dark .type-icon {
  color: #81c784;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.type-label {
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
}

html.dark .type-label {
  color: #e0e0e0;
}

.type-tag {
  font-size: 16px !important;
  font-weight: 600 !important;
  padding: 10px 20px !important;
  border-radius: 12px !important;
}

.search-filter-section {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  padding: 20px;
  background: var(--rc-search-bg);
  border-radius: 16px;
  border: 1px solid var(--rc-border-light);
}

.search-input {
  flex: 1;
}

.search-input :deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(102, 126, 234, 0.3);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
}

html.dark .search-input :deep(.el-input__wrapper) {
  background: rgba(30, 35, 48, 0.95);
  border-color: rgba(129, 199, 132, 0.3);
}

.search-input :deep(.el-input__wrapper):hover {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

html.dark .search-input :deep(.el-input__wrapper):hover {
  box-shadow: 0 4px 12px rgba(129, 199, 132, 0.2);
}

.filter-select {
  width: 180px;
}

.sort-select {
  width: 150px;
}

.filter-select :deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(102, 126, 234, 0.3);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
}

html.dark .filter-select :deep(.el-input__wrapper) {
  background: rgba(30, 35, 48, 0.95);
  border-color: rgba(129, 199, 132, 0.3);
}

.filter-select :deep(.el-input__wrapper):hover {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

html.dark .filter-select :deep(.el-input__wrapper):hover {
  box-shadow: 0 4px 12px rgba(129, 199, 132, 0.2);
}

@media (max-width: 768px) {
  .tasks-header {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
  }
  
  .header-left {
    flex-direction: column;
    gap: 10px;
  }
  
  .header-left h1 {
    font-size: 18px;
    text-align: center;
  }
  
  .tasks-content {
    padding: 20px;
  }
  
  .tasks-card {
    padding: 20px 15px;
  }
  
  .tasks-title {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .tasks-title h2 {
    font-size: 20px;
  }
  
  .header-right {
    flex-direction: row;
    gap: 10px;
    align-items: center;
    justify-content: center;
  }
  
  .theme-status {
    font-size: 12px;
    padding: 8px 12px;
  }
  
  .user-name {
    font-size: 14px;
    padding: 8px 16px;
  }
  
  .theme-toggle-icon {
    width: 45px;
    height: 45px;
  }
  
  .search-filter-section {
    flex-direction: column;
    gap: 15px;
  }
  
  .filter-select {
    width: 100%;
  }
  
  .sort-select {
    width: 100%;
  }
  
  .task-type-section {
    gap: 10px;
  }
  
  .task-type-button {
    flex: 1;
    min-width: calc(50% - 5px);
    font-size: 12px !important;
    padding: 10px 16px !important;
  }
  
  .task-type-button .el-icon {
    width: 14px !important;
    height: 14px !important;
  }
  
  .current-task-type-display {
    padding: 12px 16px;
    gap: 8px;
  }
  
  .type-icon {
    font-size: 20px;
  }
  
  .type-label {
    font-size: 14px;
  }
  
  .type-tag {
    font-size: 14px !important;
    padding: 8px 16px !important;
  }
}
</style>


