<template>
  <div class="upload-container">
    <div class="upload-header">
      <div class="header-left">
        <el-button 
          type="primary" 
          :icon="ArrowLeft" 
          @click="goBack"
          class="back-button"
        >
          返回导航页
        </el-button>
        <h1>三维重建全流程文件智慧管理系统 - 数据采集</h1>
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
    
    <div class="upload-content">
      <div class="upload-card">
        <div class="upload-title">
          <el-icon size="50" class="upload-icon"><VideoCamera /></el-icon>
          <h2>视频压缩包上传</h2>
          <p>请选择要上传的视频压缩包文件，支持最大2GB的文件</p>
        </div>
        
        <el-form 
          ref="uploadFormRef" 
          :model="uploadForm" 
          :rules="uploadRules"
          label-width="120px"
          class="upload-form"
        >
          <el-form-item label="文件名称" prop="fileName">
            <el-input 
              v-model="uploadForm.fileName" 
              placeholder="请输入视频压缩包名称"
              clearable
              size="large"
            />
          </el-form-item>
          
          <el-form-item label="选择文件" prop="file">
            <el-upload
              ref="uploadRef"
              :auto-upload="false"
              :on-change="handleFileChange"
              :before-upload="beforeUpload"
              :show-file-list="true"
              :limit="1"
              accept=".zip,.rar,.7z"
              drag
              class="upload-dragger"
            >
              <el-icon class="el-icon--upload"><upload-filled /></el-icon>
              <div class="el-upload__text">
                将文件拖到此处，或<em>点击上传</em>
              </div>
              <template #tip>
                <div class="el-upload__tip">
                  支持 .zip、.rar、.7z 格式，文件大小不超过2GB
                </div>
              </template>
            </el-upload>
          </el-form-item>
          
          <el-form-item>
            <el-button 
              type="primary" 
              @click="handleUpload"
              :loading="uploading"
              :disabled="!uploadForm.fileName || !selectedFile"
              size="large"
              class="upload-button"
            >
              {{ uploading ? '上传中...' : '开始上传' }}
            </el-button>
            <el-button @click="resetForm" size="large" class="reset-button">重置</el-button>
          </el-form-item>
        </el-form>
        
        <div v-if="uploadProgress > 0" class="progress-section">
          <el-progress 
            :percentage="uploadProgress" 
            :status="uploadStatus"
            :stroke-width="10"
            class="upload-progress"
          />
          <p class="progress-text">{{ progressText }}</p>
        </div>
        
        <div v-if="uploadResult" class="result-section">
          <el-alert
            :title="uploadResult.success ? '上传成功' : '上传失败'"
            :type="uploadResult.success ? 'success' : 'error'"
            :description="uploadResult.message"
            show-icon
            :closable="false"
            class="result-alert"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type UploadInstance } from 'element-plus'
import { 
  VideoCamera, 
  UploadFilled, 
  ArrowLeft
} from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'
import { uploadVideoZipFile } from '@/api'

const router = useRouter()
const userStore = useUserStore()
const { isDark, toggleTheme } = useTheme()

const uploadFormRef = ref<FormInstance>()
const uploadRef = ref<UploadInstance>()
const uploading = ref(false)
const uploadProgress = ref(0)
const uploadStatus = ref<'success' | 'exception' | ''>('')
const progressText = ref('')
const selectedFile = ref<File | null>(null)
const uploadResult = ref<{ success: boolean; message: string } | null>(null)

const uploadForm = reactive({
  fileName: '',
  file: null as File | null
})

const uploadRules = {
  fileName: [
    { required: true, message: '请输入文件名称', trigger: 'blur' },
    { min: 1, max: 100, message: '文件名称长度在1到100个字符', trigger: 'blur' }
  ],
  file: [
    { required: true, message: '请选择要上传的文件', trigger: 'change' }
  ]
}

onMounted(async () => {
  await userStore.initUserName()
})

const goBack = () => {
  router.push('/navigation')
}

const handleFileChange = (file: any) => {
  selectedFile.value = file.raw
  uploadForm.file = file.raw
  
  if (!uploadForm.fileName) {
    uploadForm.fileName = file.name
  }
  
  uploadResult.value = null
  uploadProgress.value = 0
  uploadStatus.value = ''
}

const beforeUpload = (file: File) => {
  const isValidType = /\.(zip|rar|7z)$/i.test(file.name)
  const isLt2GB = file.size / 1024 / 1024 / 1024 < 2

  if (!isValidType) {
    ElMessage.error('只能上传 .zip、.rar、.7z 格式的文件!')
    return false
  }
  if (!isLt2GB) {
    ElMessage.error('文件大小不能超过 2GB!')
    return false
  }
  return true
}

const resetForm = () => {
  uploadFormRef.value?.resetFields()
  uploadRef.value?.clearFiles()
  selectedFile.value = null
  uploadForm.fileName = ''
  uploadResult.value = null
  uploadProgress.value = 0
  uploadStatus.value = ''
  progressText.value = ''
}

const handleUpload = async () => {
  if (!uploadFormRef.value) return
  
  try {
    await uploadFormRef.value.validate()
    
    if (!selectedFile.value) {
      ElMessage.error('请选择要上传的文件')
      return
    }
    
    uploading.value = true
    uploadProgress.value = 0
    uploadStatus.value = ''
    progressText.value = '准备上传...'
    uploadResult.value = null
    
    const formData = new FormData()
    formData.append('videoZipFileName', uploadForm.fileName)
    formData.append('videoZipFile', selectedFile.value)
    
    progressText.value = '正在上传文件...'
    
    const response = await uploadVideoZipFile(formData) as any
    
    if (response.success) {
      uploadProgress.value = 100
      uploadStatus.value = 'success'
      progressText.value = '上传完成!'
      uploadResult.value = {
        success: true,
        message: response.data || '文件上传成功'
      }
      ElMessage.success('文件上传成功!')
      
      setTimeout(() => {
        resetForm()
      }, 2000)
    } else {
      uploadProgress.value = 0
      uploadStatus.value = 'exception'
      progressText.value = '上传失败'
      uploadResult.value = {
        success: false,
        message: response.message || '上传失败'
      }
      ElMessage.error(response.message || '上传失败')
    }
  } catch (error: any) {
    uploadProgress.value = 0
    uploadStatus.value = 'exception'
    progressText.value = '上传失败'
    uploadResult.value = {
      success: false,
      message: error.message || '上传过程中发生错误'
    }
    ElMessage.error(error.message || '上传过程中发生错误')
  } finally {
    uploading.value = false
  }
}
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

.upload-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #fdf6e3;
}

.upload-container::before {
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

html.dark .upload-container {
  background: #050510;
}

html.dark .upload-container::before {
  background: 
    radial-gradient(circle at 20% 30%, rgba(147, 255, 250, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(111, 82, 255, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 40% 50%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #050510 0%, #0a0e27 50%, #1a1f3a 100%);
}

.upload-container::after {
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

html.dark .upload-container::after {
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

.upload-header {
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
  color: white !important;
  font-size: 16px;
  font-weight: 600;
  padding: 10px 20px;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 15px rgba(74, 95, 199, 0.4);
}

html.dark .theme-status {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.3);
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
  background: transparent;
  transition: all 0.3s ease;
}

.theme-toggle-icon:hover {
  transform: translateY(-3px) scale(1.05);
}

.upload-content {
  position: relative;
  z-index: 10;
  padding: 40px;
  max-width: 900px;
  margin: 0 auto;
}

.upload-card {
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 50px;
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  border: 1px solid var(--rc-card-border);
  transition: all 0.3s ease;
}

.upload-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}

.upload-title {
  text-align: center;
  margin-bottom: 50px;
}

.upload-icon {
  color: #4a5fc7;
  margin-bottom: 25px;
}

html.dark .upload-icon {
  color: #81c784;
  filter: drop-shadow(0 4px 8px rgba(129, 199, 132, 0.3));
}

.upload-title h2 {
  color: #0d0d0d;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 15px;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .upload-title h2 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .upload-title h2 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .upload-title h2 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.upload-title p {
  color: #7f8c8d;
  font-size: 18px;
  font-weight: 500;
}

html.dark .upload-title p {
  color: #b0b0b0;
}

.upload-form {
  margin-bottom: 40px;
}

.upload-dragger {
  width: 100%;
  border-radius: 16px !important;
  border: 2px dashed #667eea !important;
  background: rgba(102, 126, 234, 0.05) !important;
  transition: all 0.3s ease !important;
}

html.dark .upload-dragger {
  border-color: #81c784 !important;
  background: rgba(129, 199, 132, 0.05) !important;
}

.upload-dragger:hover {
  border-color: #764ba2 !important;
  background: rgba(102, 126, 234, 0.1) !important;
  transform: translateY(-2px);
}

html.dark .upload-dragger:hover {
  border-color: #4caf50 !important;
  background: rgba(129, 199, 132, 0.1) !important;
}

:deep(.el-upload-list) {
  margin-top: 20px;
}

:deep(.el-upload-list__item) {
  background: rgba(255, 255, 255, 0.9) !important;
  border: 1px solid rgba(102, 126, 234, 0.3) !important;
  border-radius: 12px !important;
  padding: 15px 20px !important;
  margin-bottom: 10px !important;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
  transition: all 0.3s ease !important;
}

html.dark :deep(.el-upload-list__item) {
  background: rgba(26, 26, 46, 0.9) !important;
  border: 1px solid rgba(129, 199, 132, 0.3) !important;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3) !important;
}

:deep(.el-upload-list__item:hover) {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
}

html.dark :deep(.el-upload-list__item:hover) {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4) !important;
}

:deep(.el-upload-list__item-name) {
  color: #2c3e50 !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  margin-left: 10px !important;
}

html.dark :deep(.el-upload-list__item-name) {
  color: #e0e0e0 !important;
}

:deep(.el-upload-list__item-status-label) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  color: white !important;
  border-radius: 8px !important;
  padding: 4px 12px !important;
  font-size: 12px !important;
  font-weight: 600 !important;
}

html.dark :deep(.el-upload-list__item-status-label) {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
}

:deep(.el-icon-document) {
  color: #667eea !important;
  font-size: 20px !important;
}

html.dark :deep(.el-icon-document) {
  color: #81c784 !important;
}

:deep(.el-upload-list__item-delete) {
  color: #e74c3c !important;
  font-size: 18px !important;
  transition: all 0.3s ease !important;
}

:deep(.el-upload-list__item-delete:hover) {
  color: #c0392b !important;
  transform: scale(1.1) !important;
}

.upload-button {
  width: 220px;
  margin-right: 20px;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  border-radius: 16px !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  padding: 16px 32px !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 8px 25px rgba(74, 95, 199, 0.5),
              0 0 15px rgba(74, 95, 199, 0.3) !important;
}

.upload-button::before {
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

html.dark .upload-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4),
              0 0 15px rgba(129, 199, 132, 0.2) !important;
}

.upload-button:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.upload-button:hover::before {
  width: 300px;
  height: 300px;
}

html.dark .upload-button:hover {
  box-shadow: 0 12px 35px rgba(129, 199, 132, 0.5),
              0 0 25px rgba(129, 199, 132, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.reset-button {
  background: rgba(108, 117, 125, 0.1) !important;
  border: 1px solid rgba(108, 117, 125, 0.3) !important;
  color: #6c757d !important;
  border-radius: 16px !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  padding: 16px 32px !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
}

.reset-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(108, 117, 125, 0.2);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

html.dark .reset-button {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
  color: #e0e0e0 !important;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important;
}

.reset-button:hover {
  background: rgba(108, 117, 125, 0.2) !important;
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
}

.reset-button:hover::before {
  width: 300px;
  height: 300px;
}

html.dark .reset-button:hover {
  background: rgba(255, 255, 255, 0.2) !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3) !important;
}

.progress-section {
  margin: 40px 0;
  text-align: center;
}

.upload-progress {
  margin-bottom: 15px;
}

.progress-text {
  color: #7f8c8d;
  font-size: 16px;
  font-weight: 500;
  margin: 0;
}

html.dark .progress-text {
  color: #b0b0b0;
}

.result-section {
  margin-top: 40px;
}

.result-alert {
  margin: 0;
  border-radius: 12px !important;
}

@media (max-width: 768px) {
  .upload-container {
    padding: 0;
  }
  
  .upload-header {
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
  
  .upload-content {
    padding: 20px;
  }
  
  .upload-card {
    padding: 30px 20px;
    border-radius: 20px;
  }
  
  .upload-title h2 {
    font-size: 24px;
  }
  
  .upload-title p {
    font-size: 16px;
  }
  
  .upload-button {
    width: 100%;
    margin-right: 0;
    margin-bottom: 15px;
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
  
  .theme-toggle {
    width: 45px;
    height: 45px;
    font-size: 18px;
  }
}
</style>


