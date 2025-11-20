<template>
  <div class="home-container">
    <div class="home-header">
      <div class="header-left">
        <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="header-logo" />
        <h1>三维重建全流程文件智慧管理系统</h1>
      </div>
      <div class="header-right">
        <span class="theme-status">{{ isDark ? '黑夜模式' : '白天模式' }}</span>
        <img 
          src="/src/assets/AiWorkShop_icon.png" 
          alt="主题切换" 
          @click="toggleTheme"
          class="theme-toggle-icon"
        />
        <el-button type="primary" @click="goToLogin">登录系统</el-button>
      </div>
    </div>
    
    <div class="home-content">
      <div class="hero-section">
        <div class="hero-content">
          <h2>三维重建全流程文件智慧管理系统</h2>
          <p class="hero-subtitle">智能化管理三维重建全流程，提升工作效率，确保数据安全</p>
          <div class="hero-buttons">
            <el-button type="primary" size="large" @click="goToLogin">
              立即体验
            </el-button>
            <el-button size="large" @click="scrollToFeatures">
              了解更多
            </el-button>
          </div>
        </div>
        <div class="hero-image">
          <div class="system-preview">
            <div class="preview-card">
              <el-icon size="60" class="preview-icon"><VideoCamera /></el-icon>
              <h4>数据采集</h4>
            </div>
            <div class="preview-card">
              <el-icon size="60" class="preview-icon"><Picture /></el-icon>
              <h4>抽帧收集</h4>
            </div>
            <div class="preview-card">
              <el-icon size="60" class="preview-icon"><Grid /></el-icon>
              <h4>重建收集</h4>
            </div>
            <div class="preview-card">
              <el-icon size="60" class="preview-icon"><MagicStick /></el-icon>
              <h4>高斯泼溅</h4>
            </div>
            <div class="preview-card">
              <el-icon size="60" class="preview-icon"><Tools /></el-icon>
              <h4>模型打磨</h4>
            </div>
          </div>
        </div>
      </div>
      
      <div class="features-section" ref="featuresRef">
        <h3>系统特色</h3>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <el-icon size="40"><Lock /></el-icon>
            </div>
            <h4>安全可靠</h4>
            <p>采用JWT认证机制，确保用户数据安全，支持权限分级管理</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <el-icon size="40"><Timer /></el-icon>
            </div>
            <h4>高效便捷</h4>
            <p>智能化文件管理，自动命名规则，支持批量操作，大幅提升工作效率</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <el-icon size="40"><Monitor /></el-icon>
            </div>
            <h4>实时监控</h4>
            <p>全流程状态跟踪，实时进度监控，异常处理机制，确保流程顺畅</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <el-icon size="40"><DataAnalysis /></el-icon>
            </div>
            <h4>数据分析</h4>
            <p>智能数据统计，可视化图表展示，支持多维度分析，助力决策优化</p>
          </div>
        </div>
      </div>
      
      <div class="process-section">
        <h3>工作流程</h3>
        <div class="process-flow">
          <div class="process-step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h4>数据采集</h4>
              <p>上传采集视频文件，系统自动处理并开始三维重建流程</p>
            </div>
          </div>
          
          <div class="process-arrow">
            <el-icon size="24"><ArrowRight /></el-icon>
          </div>
          
          <div class="process-step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h4>抽帧收集</h4>
              <p>接收视频文件，进行智能抽帧处理，提取关键帧数据</p>
            </div>
          </div>
          
          <div class="process-arrow">
            <el-icon size="24"><ArrowRight /></el-icon>
          </div>
          
          <div class="process-step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h4>重建收集</h4>
              <p>接收抽帧图片，进行稀疏重建处理，生成点云数据</p>
            </div>
          </div>
          
          <div class="process-arrow">
            <el-icon size="24"><ArrowRight /></el-icon>
          </div>
          
          <div class="process-step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h4>高斯泼溅</h4>
              <p>接收重建数据，进行高斯泼溅处理，优化模型质量</p>
            </div>
          </div>
          
          <div class="process-arrow">
            <el-icon size="24"><ArrowRight /></el-icon>
          </div>
          
          <div class="process-step">
            <div class="step-number">5</div>
            <div class="step-content">
              <h4>模型打磨</h4>
              <p>接收高斯泼溅结果，进行最终模型打磨，输出高质量三维模型</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="cta-section">
        <h3>开始您的三维重建之旅</h3>
        <p>立即登录系统，体验智能化三维重建全流程管理</p>
        <el-button type="primary" size="large" @click="goToLogin">
          立即开始
        </el-button>
      </div>
    </div>
    
    <div class="home-footer">
      <div class="footer-content">
        <div class="footer-left">
          <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="footer-logo" />
          <span>人工智能创作坊</span>
        </div>
        <div class="footer-right">
          <p>&copy; 2025 三维重建全流程文件智慧管理系统. All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { 
  VideoCamera, 
  Picture, 
  Grid, 
  MagicStick, 
  Tools,
  Lock,
  Timer,
  Monitor,
  DataAnalysis,
  ArrowRight,
  Sunny,
  Moon
} from '@element-plus/icons-vue'
import { useTheme } from '@/composables/useTheme'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const { isDark, toggleTheme } = useTheme()
const userStore = useUserStore()
const featuresRef = ref<HTMLElement>()

const goToLogin = async () => {
  const token = localStorage.getItem('token')
  if (token && await userStore.isTokenValid(token)) {
    router.push('/navigation')
  } else {
    router.push('/login')
  }
}

const scrollToFeatures = () => {
  featuresRef.value?.scrollIntoView({ behavior: 'smooth' })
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

.home-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #fdf6e3;
}

.home-container::before {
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

html.dark .home-container {
  background: #050510;
}

html.dark .home-container::before {
  background: 
    radial-gradient(circle at 20% 30%, rgba(147, 255, 250, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(111, 82, 255, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 40% 50%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #050510 0%, #0a0e27 50%, #1a1f3a 100%);
}

.home-container::after {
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

html.dark .home-container::after {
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

.home-header {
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

.header-logo {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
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

.home-content {
  position: relative;
  z-index: 10;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
}

.hero-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  padding: 80px 0;
  min-height: 600px;
}

.hero-content h2 {
  color: #0d0d0d;
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .hero-content h2 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .hero-content h2 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .hero-content h2 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.hero-subtitle {
  color: #7f8c8d;
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 40px;
  line-height: 1.6;
}

html.dark .hero-subtitle {
  color: #b0b0b0;
}

.hero-buttons {
  display: flex;
  gap: 20px;
}

.hero-buttons .el-button {
  padding: 16px 32px !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  border-radius: 16px !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.hero-buttons .el-button::before {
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

.hero-buttons .el-button--primary {
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  box-shadow: 0 8px 25px rgba(74, 95, 199, 0.5),
              0 0 15px rgba(74, 95, 199, 0.3) !important;
}

html.dark .hero-buttons .el-button--primary {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4),
              0 0 15px rgba(129, 199, 132, 0.2) !important;
}

.hero-buttons .el-button--primary:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.hero-buttons .el-button--primary:hover::before {
  width: 300px;
  height: 300px;
}

html.dark .hero-buttons .el-button--primary:hover {
  box-shadow: 0 12px 35px rgba(129, 199, 132, 0.5),
              0 0 25px rgba(129, 199, 132, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.system-preview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 40px;
}

.preview-card {
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 30px 20px;
  text-align: center;
  border: 1px solid var(--rc-card-border);
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  transition: all 0.3s ease;
}

.preview-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}

.preview-icon {
  color: #4a5fc7;
  margin-bottom: 15px;
}

html.dark .preview-icon {
  color: #81c784;
}

.preview-card h4 {
  color: #0d0d0d;
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

html.dark .preview-card h4 {
  color: #ffffff;
}

.features-section {
  padding: 80px 0;
  text-align: center;
}

.features-section h3 {
  color: #0d0d0d;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 60px;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .features-section h3 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .features-section h3 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .features-section h3 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
}

.feature-card {
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px 30px;
  text-align: center;
  border: 1px solid var(--rc-card-border);
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}

.feature-icon {
  color: #4a5fc7;
  margin-bottom: 20px;
}

html.dark .feature-icon {
  color: #81c784;
}

.feature-card h4 {
  color: #0d0d0d;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 15px;
}

html.dark .feature-card h4 {
  color: #ffffff;
}

.feature-card p {
  color: #7f8c8d;
  font-size: 16px;
  line-height: 1.6;
}

html.dark .feature-card p {
  color: #b0b0b0;
}

.process-section {
  padding: 80px 0;
  text-align: center;
}

.process-section h3 {
  color: #0d0d0d;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 60px;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .process-section h3 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .process-section h3 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .process-section h3 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.process-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}

.process-step {
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 30px 20px;
  text-align: center;
  border: 1px solid var(--rc-card-border);
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  transition: all 0.3s ease;
  min-width: 200px;
}

.process-step:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px var(--rc-shadow-medium);
}

.step-number {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  margin: 0 auto 15px;
}

html.dark .step-number {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
}

.step-content h4 {
  color: #0d0d0d;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

html.dark .step-content h4 {
  color: #ffffff;
}

.step-content p {
  color: #7f8c8d;
  font-size: 14px;
  line-height: 1.5;
}

html.dark .step-content p {
  color: #b0b0b0;
}

.process-arrow {
  color: #4a5fc7;
}

html.dark .process-arrow {
  color: #81c784;
}

.cta-section {
  padding: 80px 0;
  text-align: center;
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  margin: 40px 0;
  border: 1px solid var(--rc-card-border);
  box-shadow: 0 20px 40px var(--rc-shadow-light);
}

.cta-section h3 {
  color: #0d0d0d;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 20px;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  .cta-section h3 {
    background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

html.dark .cta-section h3 {
  color: #ffffff;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  html.dark .cta-section h3 {
    background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.cta-section p {
  color: #7f8c8d;
  font-size: 18px;
  margin-bottom: 30px;
}

html.dark .cta-section p {
  color: #b0b0b0;
}

.cta-section .el-button {
  padding: 18px 45px !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  border-radius: 16px !important;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 8px 25px rgba(74, 95, 199, 0.5),
              0 0 15px rgba(74, 95, 199, 0.3) !important;
}

.cta-section .el-button::before {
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

html.dark .cta-section .el-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4),
              0 0 15px rgba(129, 199, 132, 0.2) !important;
}

.cta-section .el-button:hover {
  transform: translateY(-3px) scale(1.02) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.cta-section .el-button:hover::before {
  width: 300px;
  height: 300px;
}

html.dark .cta-section .el-button:hover {
  box-shadow: 0 12px 35px rgba(129, 199, 132, 0.5),
              0 0 25px rgba(129, 199, 132, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.home-footer {
  position: relative;
  z-index: 10;
  background: var(--rc-header-bg);
  backdrop-filter: blur(20px);
  padding: 30px 40px;
  border-top: 1px solid var(--rc-header-border);
  margin-top: 60px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.footer-logo {
  width: 30px;
  height: 30px;
}

.footer-left span {
  color: #0d0d0d;
  font-size: 16px;
  font-weight: 600;
}

html.dark .footer-left span {
  color: #ffffff;
}

.footer-right p {
  color: #7f8c8d;
  font-size: 14px;
  margin: 0;
}

html.dark .footer-right p {
  color: #b0b0b0;
}

@media (max-width: 768px) {
  .home-header {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
  }
  
  .header-left {
    flex-direction: column;
    gap: 10px;
  }
  
  .header-logo {
    width: 40px;
    height: 40px;
  }
  
  .header-left h1 {
    font-size: 18px;
    text-align: center;
  }
  
  .home-content {
    padding: 0 20px;
  }
  
  .hero-section {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 40px 0;
  }
  
  .hero-content h2 {
    font-size: 32px;
  }
  
  .hero-subtitle {
    font-size: 16px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .system-preview {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    padding: 20px;
  }
  
  .preview-card {
    padding: 20px 15px;
  }
  
  .features-section,
  .process-section {
    padding: 40px 0;
  }
  
  .features-section h3,
  .process-section h3 {
    font-size: 28px;
    margin-bottom: 40px;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .feature-card {
    padding: 30px 20px;
  }
  
  .process-flow {
    flex-direction: column;
  }
  
  .process-arrow {
    transform: rotate(90deg);
  }
  
  .cta-section {
    padding: 40px 20px;
    margin: 20px 0;
  }
  
  .cta-section h3 {
    font-size: 24px;
  }
  
  .footer-content {
    flex-direction: column;
    gap: 15px;
    text-align: center;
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
  
  .theme-toggle {
    width: 45px;
    height: 45px;
    font-size: 18px;
  }
}
</style>




