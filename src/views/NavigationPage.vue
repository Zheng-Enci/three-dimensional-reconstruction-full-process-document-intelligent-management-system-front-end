<template>
  <div class="navigation-container">
    <div class="navigation-header">
      <div class="header-left">
        <el-button 
          type="primary" 
          :icon="HomeFilled" 
          @click="goToHome"
          class="home-button"
        >
          返回首页
        </el-button>
        <h1>三维重建全流程文件智慧管理系统</h1>
      </div>
      <div class="header-right">
        <span class="user-name">{{ userStore.userName || '用户' }}</span>
        <img 
          src="/src/assets/AiWorkShop_icon.png" 
          alt="AI工坊 主题切换" 
          @click="toggleTheme"
          class="theme-toggle-icon"
          title="点击切换主题"
        />
        <el-button type="danger" @click="handleLogout" class="logout-button">退出登录</el-button>
      </div>
    </div>
    
    <div class="navigation-content">
      <div class="welcome-section">
        <h2>欢迎使用三维重建全流程文件智慧管理系统</h2>
        <p>请选择您要进行的操作</p>
      </div>
      
      <div class="function-cards">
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
        
        <div class="function-card" @click="goToReconstruction">
          <div class="card-icon">
            <el-icon size="40"><Grid /></el-icon>
          </div>
          <h3>模型重建</h3>
          <p>接收抽帧图片，进行稀疏重建</p>
        </div>
        
        <div class="function-card" @click="goToMyTasks">
          <div class="card-icon">
            <el-icon size="40"><List /></el-icon>
          </div>
          <h3>我的任务</h3>
          <p>查看和管理我的任务列表</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  VideoCamera, 
  Picture, 
  Grid, 
  HomeFilled,
  List
} from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const userStore = useUserStore()
const { toggleTheme } = useTheme()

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

const goToHome = () => {
  router.push('/')
}

const goToDataCollection = () => {
  router.push('/video-upload')
}

const goToFrameExtraction = () => {
  router.push('/video-list')
}

const goToReconstruction = () => {
  router.push('/reconstruction-collection')
}

const goToMyTasks = () => {
  router.push('/my-tasks')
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

.navigation-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #fdf6e3;
}

.navigation-container::before {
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

.navigation-container::after {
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

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  33% { background-position: 100% 50%; }
  66% { background-position: 100% 100%; }
}


html.dark .navigation-container {
  background: #050510;
}

html.dark .navigation-container::before {
  background: 
    radial-gradient(circle at 20% 30%, rgba(147, 255, 250, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(111, 82, 255, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 40% 50%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #050510 0%, #0a0e27 50%, #1a1f3a 100%);
}

html.dark .navigation-container::after {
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

.navigation-header {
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

.home-button {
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

.home-button::before {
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

html.dark .home-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4),
              0 0 15px rgba(129, 199, 132, 0.2) !important;
}

.home-button:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.home-button:hover::before {
  width: 300px;
  height: 300px;
}

html.dark .home-button:hover {
  box-shadow: 0 12px 35px rgba(129, 199, 132, 0.5),
              0 0 25px rgba(129, 199, 132, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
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
    color: transparent;
  }
}

.header-right {
  display: flex;
  gap: 20px;
  align-items: center;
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

.navigation-content {
  position: relative;
  z-index: 10;
  padding: 60px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-section {
  text-align: center;
  margin-bottom: 50px;
}

.welcome-section h2 {
  color: #0d0d0d;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .welcome-section h2 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .welcome-section h2 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .welcome-section h2 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent;
  }
}

.welcome-section p {
  color: #666666;
  font-size: 18px;
  font-weight: 500;
}

html.dark .welcome-section p {
  color: rgba(255, 255, 255, 0.8);
}

.function-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}

.function-card {
  position: relative;
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--rc-card-border);
  box-shadow: 0 20px 40px var(--rc-shadow-light);
}

.function-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}


.card-icon {
  color: #4a5fc7;
  margin-bottom: 24px;
  transition: all 0.3s ease;
}

html.dark .card-icon {
  color: #81c784;
}

.function-card:hover .card-icon {
  transform: scale(1.15) rotate(5deg);
}

.function-card h3 {
  color: #0d0d0d;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
}

html.dark .function-card h3 {
  color: #ffffff;
}

.function-card p {
  color: #666666;
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

html.dark .function-card p {
  color: rgba(255, 255, 255, 0.8);
}

.logout-button {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%) !important;
  border: none !important;
  border-radius: 16px !important;
  padding: 12px 24px !important;
  font-weight: 600 !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 8px 25px rgba(231, 76, 60, 0.4),
              0 0 15px rgba(231, 76, 60, 0.2) !important;
}

.logout-button::before {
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

.logout-button:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(231, 76, 60, 0.5),
              0 0 25px rgba(231, 76, 60, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.logout-button:hover::before {
  width: 300px;
  height: 300px;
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
    flex-direction: row;
    gap: 10px;
  }
  
  .header-left h1 {
    font-size: 14px;
    text-align: center;
  }
  
  .home-button {
    padding: 8px 12px;
    font-size: 12px;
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
  
  .function-cards {
    grid-template-columns: 1fr;
    gap: 20px;
    max-width: 100%;
  }
  
  .function-card {
    padding: 30px 20px;
  }
  
  .function-card h3 {
    font-size: 18px;
  }
  
  .function-card p {
    font-size: 14px;
  }
  
  .card-icon {
    margin-bottom: 20px;
  }
  
  .header-right {
    flex-direction: row;
    gap: 8px;
    align-items: center;
    justify-content: center;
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


