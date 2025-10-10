<template>
  <div class="navigation-container">
    <div class="navigation-header">
      <div class="header-left">
        <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="header-logo" />
        <h1>三维重建全流程文件智慧管理系统</h1>
      </div>
      <div class="header-right">
        <span class="user-name">{{ userStore.userName || '用户' }}</span>
        <span class="theme-status">{{ isDark ? '黑夜模式' : '白天模式' }}</span>
        <el-button 
          :icon="isDark ? Sunny : Moon" 
          circle 
          @click="testThemeToggle"
          class="theme-toggle"
          size="large"
          type="primary"
        />
        <el-button type="danger" @click="handleLogout">退出登录</el-button>
      </div>
    </div>
    
    <div class="navigation-content">
      <div class="welcome-section">
        <h2>欢迎使用三维重建全流程文件智慧管理系统</h2>
        <p>请选择您要进行的操作</p>
      </div>
      
      <div class="function-cards">
        <div class="card-row">
          <div class="function-card" @click="goToDataCollection">
            <div class="card-icon">
              <el-icon size="40"><VideoCamera /></el-icon>
            </div>
            <h3>数据采集</h3>
            <p>上传采集视频文件，开始三维重建流程</p>
          </div>
          
          <div class="function-card" @click="goToFrameExtraction">
            <div class="card-icon">
              <el-icon size="40"><Picture /></el-icon>
            </div>
            <h3>抽帧收集</h3>
            <p>接收视频文件，进行抽帧处理</p>
          </div>
        </div>
        
        <div class="card-row">
          <div class="function-card" @click="goToReconstruction">
            <div class="card-icon">
              <el-icon size="40"><Grid /></el-icon>
            </div>
            <h3>重建收集</h3>
            <p>接收抽帧图片，进行稀疏重建</p>
          </div>
          
          <div class="function-card" @click="goToGaussianSplatting">
            <div class="card-icon">
              <el-icon size="40"><MagicStick /></el-icon>
            </div>
            <h3>高斯泼溅</h3>
            <p>接收重建数据，进行高斯泼溅处理</p>
          </div>
        </div>
        
        <div class="card-row">
          <div class="function-card" @click="goToModelPolishing">
            <div class="card-icon">
              <el-icon size="40"><Tools /></el-icon>
            </div>
            <h3>模型打磨</h3>
            <p>接收高斯泼溅结果，进行模型打磨</p>
          </div>
          
          <div class="function-card" @click="goToProcessManagement">
            <div class="card-icon">
              <el-icon size="40"><Setting /></el-icon>
            </div>
            <h3>流程管理</h3>
            <p>查看和管理所有流程状态</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  VideoCamera, 
  Picture, 
  Grid, 
  MagicStick, 
  Tools, 
  Setting,
  Sunny,
  Moon
} from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const userStore = useUserStore()
const { isDark, toggleTheme } = useTheme()

onMounted(async () => {
  await userStore.initUserName()
})

const testThemeToggle = () => {
  toggleTheme()
}

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    userStore.clearToken()
    ElMessage.success('已退出登录')
    router.push('/login')
  } catch {
  }
}

const goToDataCollection = () => {
  router.push('/video-upload')
}

const goToFrameExtraction = () => {
  ElMessage.info('抽帧收集功能开发中...')
}

const goToReconstruction = () => {
  ElMessage.info('重建收集功能开发中...')
}

const goToGaussianSplatting = () => {
  ElMessage.info('高斯泼溅功能开发中...')
}

const goToModelPolishing = () => {
  ElMessage.info('模型打磨功能开发中...')
}

const goToProcessManagement = () => {
  ElMessage.info('流程管理功能开发中...')
}
</script>

<style scoped>
.navigation-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  transition: background 0.3s ease;
}

html.dark .navigation-container {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
}

.navigation-header {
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

html.dark .navigation-header {
  background: rgba(26, 26, 46, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-logo {
  width: 50px;
  height: 50px;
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

.navigation-content {
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-section {
  text-align: center;
  margin-bottom: 40px;
}

.welcome-section h2 {
  color: #2c3e50;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .welcome-section h2 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.welcome-section p {
  color: #7f8c8d;
  font-size: 18px;
  font-weight: 500;
}

html.dark .welcome-section p {
  color: rgba(255, 255, 255, 0.8);
}

.function-cards {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.card-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.function-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

html.dark .function-card {
  background: rgba(45, 55, 72, 0.95);
  border: 1px solid rgba(45, 55, 72, 0.2);
}

.function-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

html.dark .function-card:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.card-icon {
  color: #667eea;
  margin-bottom: 20px;
}

html.dark .card-icon {
  color: #81c784;
}

.function-card h3 {
  color: #333;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
}

html.dark .function-card h3 {
  color: #e0e0e0;
}

.function-card p {
  color: #666;
  font-size: 14px;
  line-height: 1.5;
}

html.dark .function-card p {
  color: #b0b0b0;
}

@media (max-width: 768px) {
  .navigation-container {
    padding: 0;
  }
  
  .navigation-header {
    padding: 10px 15px;
    flex-direction: column;
    gap: 10px;
  }
  
  .header-left {
    flex-direction: column;
    gap: 8px;
  }
  
  .header-logo {
    width: 40px;
    height: 40px;
  }
  
  .header-left h1 {
    font-size: 16px;
    text-align: center;
  }
  
  .navigation-content {
    padding: 15px;
  }
  
  .welcome-section {
    margin-bottom: 20px;
  }
  
  .welcome-section h2 {
    font-size: 20px;
  }
  
  .welcome-section p {
    font-size: 14px;
  }
  
  .card-row {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .function-card {
    padding: 15px;
  }
  
  .function-card h3 {
    font-size: 16px;
  }
  
  .function-card p {
    font-size: 12px;
  }
  
  .card-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
  
  .header-right {
    flex-direction: row;
    gap: 8px;
    align-items: center;
    justify-content: center;
  }
  
  .theme-status {
    font-size: 10px;
    padding: 2px 6px;
  }
  
  .user-name {
    font-size: 12px;
    padding: 4px 8px;
  }
  
  .theme-toggle {
    width: 35px;
    height: 35px;
    font-size: 14px;
  }
}
</style>
