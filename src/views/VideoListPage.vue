<template>
  <div class="video-list-container">
    <div class="list-header">
      <div class="header-left">
        <el-button 
          type="primary" 
          :icon="ArrowLeft" 
          @click="goBack"
          class="back-button"
        >
          返回导航页
        </el-button>
        <h1>已上传视频文件列表</h1>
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
    
    <div class="list-content">
      <div class="list-card">
        <div class="list-title">
          <el-icon size="40" class="list-icon"><Document /></el-icon>
          <h2>视频文件列表</h2>
          <el-button 
            type="primary" 
            @click="refreshList"
            :loading="loading"
            :icon="Refresh"
            class="refresh-button"
          >
            刷新列表
          </el-button>
        </div>
        
        <div class="search-filter-section">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索文件名称或上传学生姓名"
            clearable
            class="search-input"
            :prefix-icon="Search"
            @input="handleSearch"
          />
          <el-select
            v-model="statusFilter"
            placeholder="筛选处理状态"
            clearable
            class="filter-select"
            @change="handleFilter"
          >
            <el-option label="全部" value="" />
            <el-option label="已处理" value="processed" />
            <el-option label="未处理" value="unprocessed" />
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
            :data="filteredVideoList" 
            style="width: 100%"
            :empty-text="emptyText"
            class="frames-table"
            max-height="600"
          >
            <el-table-column prop="zipFileName" label="文件名" min-width="200" />
            <el-table-column prop="uploadTime" label="上传时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.uploadTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="studentName" label="上传学生" min-width="160">
              <template #default="{ row }">
                {{ row.studentName || '未知上传者' }}
              </template>
            </el-table-column>
            <el-table-column prop="processStudentName" label="处理学生" min-width="200">
              <template #default="{ row }">
                <span v-if="row.processStudentName">{{ row.processStudentName }}</span>
                <el-button
                  v-else
                  type="success"
                  size="small"
                  :icon="Check"
                  @click="handleAcceptTask(row.zipFileName)"
                  :loading="acceptingTask === row.zipFileName"
                >
                  接收任务
                </el-button>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.processStudentName ? 'success' : 'info'" size="small">
                  {{ row.processStudentName ? '已处理' : '未处理' }}
                </el-tag>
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
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Document, Refresh, Search, Check } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'
import { getAllVideoZipFiles, acceptVideoZipFileTask } from '@/api/file.api'

interface VideoZipFile {
  zipFileName: string
  uploadTime: string
  studentName: string
  processStudentName: string | null
}

const router = useRouter()
const userStore = useUserStore()
const { isDark, toggleTheme } = useTheme()

const loading = ref(false)
const videoList = ref<VideoZipFile[]>([])
const errorMessage = ref('')
const emptyText = ref('暂无数据')
const acceptingTask = ref<string | null>(null)
const searchKeyword = ref('')
const statusFilter = ref('')
const sortOrder = ref('desc')

const filteredVideoList = computed(() => {
  let result = videoList.value
  
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(item => 
      item.zipFileName.toLowerCase().includes(keyword) ||
      item.studentName.toLowerCase().includes(keyword)
    )
  }
  
  if (statusFilter.value === 'processed') {
    result = result.filter(item => item.processStudentName !== null)
  } else if (statusFilter.value === 'unprocessed') {
    result = result.filter(item => item.processStudentName === null)
  }
  
  result = [...result].sort((a, b) => {
    const dateA = new Date(a.uploadTime).getTime()
    const dateB = new Date(b.uploadTime).getTime()
    if (sortOrder.value === 'desc') {
      return dateB - dateA
    } else {
      return dateA - dateB
    }
  })
  
  return result
})

const handleSearch = () => {
}

const handleFilter = () => {
}

const goBack = () => {
  router.push('/navigation')
}

const loadVideoList = async () => {
  loading.value = true
  errorMessage.value = ''
  emptyText.value = '加载中...'
  
  try {
    const response = await getAllVideoZipFiles() as any
    
    if (response.success && response.data) {
      videoList.value = response.data as VideoZipFile[]
      ElMessage.success('获取视频文件列表成功')
    } else {
      errorMessage.value = response.message || '获取视频文件列表失败'
      videoList.value = []
      ElMessage.error(response.message || '获取视频文件列表失败')
    }
  } catch (error: any) {
    errorMessage.value = error.message || '加载视频文件列表时发生错误'
    videoList.value = []
    ElMessage.error(error.message || '加载视频文件列表时发生错误')
  } finally {
    loading.value = false
    emptyText.value = '暂无数据'
  }
}

const refreshList = () => {
  loadVideoList()
}

const handleAcceptTask = async (zipFileName: string) => {
  acceptingTask.value = zipFileName
  try {
    const result = await acceptVideoZipFileTask(zipFileName) as any
    if (result.success) {
      ElMessage.success(result.data || '任务接收成功')
      await loadVideoList()
    } else {
      ElMessage.error(result.message || '任务接收失败')
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || '任务接收失败'
    ElMessage.error(errorMessage)
  } finally {
    acceptingTask.value = null
  }
}

const formatDateTime = (isoString: string) => {
  if (!isoString) return ''
  try {
    const date = new Date(isoString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
  } catch {
    return isoString
  }
}

onMounted(() => {
  loadVideoList()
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

.video-list-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #fdf6e3;
}

.video-list-container::before {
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

html.dark .video-list-container {
  background: #050510;
}

html.dark .video-list-container::before {
  background: 
    radial-gradient(circle at 20% 30%, rgba(147, 255, 250, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(111, 82, 255, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 40% 50%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #050510 0%, #0a0e27 50%, #1a1f3a 100%);
}

.video-list-container::after {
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

html.dark .video-list-container::after {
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

.list-header {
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
  color: #2c3e50;
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .header-left h1 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  border-radius: 50%;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

html.dark .theme-toggle-icon {
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.3);
}

.theme-toggle-icon:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

html.dark .theme-toggle-icon:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4);
}

.list-content {
  position: relative;
  z-index: 10;
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.list-card {
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  border: 1px solid var(--rc-card-border);
  transition: all 0.3s ease;
}

.list-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}

.list-title {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--rc-border-light);
}

html.dark .list-title {
  border-bottom-color: rgba(129, 199, 132, 0.2);
}

.list-icon {
  color: #667eea;
}

html.dark .list-icon {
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

.list-title h2 {
  flex: 1;
  color: #0d0d0d;
  font-size: 28px;
  font-weight: 700;
  margin: 0;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .list-title h2 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .list-title h2 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .list-title h2 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.table-container {
  margin: 20px 0;
}

:deep(.frames-table) {
  background: var(--rc-table-bg);
  border-radius: 12px;
}

:deep(.frames-table .el-table__empty-text) {
  color: #0d0d0d !important;
}

html.dark :deep(.frames-table) {
  background: rgba(20, 26, 44, 0.92) !important;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

html.dark :deep(.frames-table .el-table__header-wrapper),
html.dark :deep(.frames-table .el-table__inner-wrapper),
html.dark :deep(.frames-table .el-table__header) {
  background: rgba(28, 36, 58, 0.92) !important;
}

html.dark :deep(.frames-table .el-table__empty-text) {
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

html.dark :deep(.el-tag.el-tag--success) {
  border-color: rgba(129, 199, 132, 0.45) !important;
  color: var(--rc-theme-primary) !important;
}

:deep(.frames-table .el-button--success) {
  background: linear-gradient(135deg, #67c23a 0%, #5daf34 100%) !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 6px 18px !important;
  font-weight: 600 !important;
  box-shadow: 0 4px 15px rgba(103, 194, 58, 0.35),
              0 0 10px rgba(103, 194, 58, 0.2) !important;
  transition: all 0.3s ease !important;
}

:deep(.frames-table .el-button--success:hover) {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 20px rgba(103, 194, 58, 0.45),
              0 0 18px rgba(103, 194, 58, 0.3) !important;
}

:deep(.frames-table .el-button--success.is-loading) {
  box-shadow: none !important;
}

html.dark :deep(.frames-table .el-button--success) {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.35),
              0 0 10px rgba(129, 199, 132, 0.2) !important;
  color: #0b1105 !important;
}

html.dark :deep(.frames-table .el-button--success:hover) {
  box-shadow: 0 8px 20px rgba(129, 199, 132, 0.45),
              0 0 18px rgba(129, 199, 132, 0.3) !important;
}

.error-section {
  margin-top: 20px;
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

.search-input {
  flex: 1;
}

.filter-select {
  width: 180px;
}

.sort-select {
  width: 150px;
}

.search-input :deep(.el-input__wrapper),
.filter-select :deep(.el-input__wrapper),
.sort-select :deep(.el-input__wrapper) {
  background: var(--rc-input-bg);
  border: 1px solid var(--rc-border-medium);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
}

html.dark .search-input :deep(.el-input__wrapper),
html.dark .filter-select :deep(.el-input__wrapper),
html.dark .sort-select :deep(.el-input__wrapper) {
  box-shadow: 0 2px 8px rgba(129, 199, 132, 0.1);
}

.search-input :deep(.el-input__wrapper):hover,
.filter-select :deep(.el-input__wrapper):hover,
.sort-select :deep(.el-input__wrapper):hover {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

html.dark .search-input :deep(.el-input__wrapper):hover,
html.dark .filter-select :deep(.el-input__wrapper):hover,
html.dark .sort-select :deep(.el-input__wrapper):hover {
  box-shadow: 0 4px 12px rgba(129, 199, 132, 0.2);
}

@media (max-width: 768px) {
  .list-header {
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
  
  .list-content {
    padding: 20px;
  }
  
  .list-card {
    padding: 20px 15px;
  }
  
  .list-title {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .list-title h2 {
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
}
</style>


