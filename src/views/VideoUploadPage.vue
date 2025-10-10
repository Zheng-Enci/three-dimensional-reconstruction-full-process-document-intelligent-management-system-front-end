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
        <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="header-logo" />
        <h1>三维重建全流程文件智慧管理系统 - 数据采集</h1>
      </div>
      <div class="header-right">
        <span class="user-name">{{ userStore.userName || '用户' }}</span>
        <span class="theme-status">{{ isDark ? '黑夜模式' : '白天模式' }}</span>
        <el-button 
          :icon="isDark ? Sunny : Moon" 
          circle 
          @click="toggleTheme"
          class="theme-toggle"
          size="large"
          type="primary"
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
  ArrowLeft,
  Sunny,
  Moon
} from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'
import { uploadVideoZipFile } from '@/api/auth'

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

const generateFileName = (originalName: string): string => {
  const now = new Date()
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '')
  const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '')
  
  const baseName = originalName.replace(/\.[^/.]+$/, '')
  const cleanName = baseName.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '')
  
  return `${dateStr}-${cleanName || 'VideoFile'}-${timeStr}`
}

const handleFileChange = (file: any) => {
  selectedFile.value = file.raw
  uploadForm.file = file.raw
  
  if (!uploadForm.fileName) {
    uploadForm.fileName = generateFileName(file.name)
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
.upload-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  transition: all 0.3s ease;
}

html.dark .upload-container {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.upload-header {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

html.dark .upload-header {
  background: rgba(26, 26, 46, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.back-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  color: white !important;
  border-radius: 12px !important;
  padding: 12px 20px !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
}

.back-button:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4) !important;
}

.header-logo {
  width: 45px;
  height: 45px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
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
  color: white;
  font-size: 16px;
  font-weight: 600;
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

html.dark .user-name {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.3);
}

.theme-toggle {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  color: white !important;
  width: 55px;
  height: 55px;
  font-size: 20px;
  border-radius: 50% !important;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3) !important;
  transition: all 0.3s ease !important;
}

html.dark .theme-toggle {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.3) !important;
}

.theme-toggle:hover {
  transform: translateY(-3px) scale(1.05) !important;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4) !important;
}

html.dark .theme-toggle:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4) !important;
}

.upload-content {
  padding: 40px;
  max-width: 900px;
  margin: 0 auto;
}

.upload-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 50px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

html.dark .upload-card {
  background: rgba(26, 26, 46, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.upload-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
}

html.dark .upload-card:hover {
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
}

.upload-title {
  text-align: center;
  margin-bottom: 50px;
}

.upload-icon {
  color: #667eea;
  margin-bottom: 25px;
  filter: drop-shadow(0 4px 8px rgba(102, 126, 234, 0.3));
}

html.dark .upload-icon {
  color: #81c784;
  filter: drop-shadow(0 4px 8px rgba(129, 199, 132, 0.3));
}

.upload-title h2 {
  color: #2c3e50;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .upload-title h2 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  padding: 15px 30px !important;
  transition: all 0.3s ease !important;
}

html.dark .upload-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
}

.upload-button:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4) !important;
}

html.dark .upload-button:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4) !important;
}

.reset-button {
  background: rgba(108, 117, 125, 0.1) !important;
  border: 1px solid rgba(108, 117, 125, 0.3) !important;
  color: #6c757d !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  padding: 15px 30px !important;
  transition: all 0.3s ease !important;
}

html.dark .reset-button {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
  color: #e0e0e0 !important;
}

.reset-button:hover {
  background: rgba(108, 117, 125, 0.2) !important;
  transform: translateY(-2px) !important;
}

html.dark .reset-button:hover {
  background: rgba(255, 255, 255, 0.2) !important;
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
  
  .header-logo {
    width: 35px;
    height: 35px;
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
