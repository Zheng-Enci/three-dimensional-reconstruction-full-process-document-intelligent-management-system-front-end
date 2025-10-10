<template>
  <div class="home-container">
    <div class="home-header">
      <div class="header-left">
        <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="header-logo" />
        <h1>三维重建全流程文件智慧管理系统</h1>
      </div>
      <div class="header-right">
        <span class="theme-status">{{ isDark ? '黑夜模式' : '白天模式' }}</span>
        <el-button 
          :icon="isDark ? Sunny : Moon" 
          circle 
          @click="toggleTheme"
          class="theme-toggle"
          size="large"
          type="primary"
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

const router = useRouter()
const { isDark, toggleTheme } = useTheme()
const featuresRef = ref<HTMLElement>()

const goToLogin = () => {
  router.push('/login')
}

const scrollToFeatures = () => {
  featuresRef.value?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  transition: all 0.3s ease;
}

html.dark .home-container {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.home-header {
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

html.dark .home-header {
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

.home-content {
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
  color: #2c3e50;
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .hero-content h2 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  padding: 15px 30px !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  border-radius: 12px !important;
}

.hero-buttons .el-button--primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  transition: all 0.3s ease !important;
}

html.dark .hero-buttons .el-button--primary {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
}

.hero-buttons .el-button--primary:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4) !important;
}

html.dark .hero-buttons .el-button--primary:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4) !important;
}

.system-preview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 40px;
}

.preview-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 30px 20px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

html.dark .preview-card {
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.preview-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

html.dark .preview-card:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.preview-icon {
  color: #667eea;
  margin-bottom: 15px;
}

html.dark .preview-icon {
  color: #81c784;
}

.preview-card h4 {
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

html.dark .preview-card h4 {
  color: #e0e0e0;
}

.features-section {
  padding: 80px 0;
  text-align: center;
}

.features-section h3 {
  color: #2c3e50;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .features-section h3 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
}

.feature-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

html.dark .feature-card {
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

html.dark .feature-card:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.feature-icon {
  color: #667eea;
  margin-bottom: 20px;
}

html.dark .feature-icon {
  color: #81c784;
}

.feature-card h4 {
  color: #2c3e50;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 15px;
}

html.dark .feature-card h4 {
  color: #e0e0e0;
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
  color: #2c3e50;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .process-section h3 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.process-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}

.process-step {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 30px 20px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  min-width: 200px;
}

html.dark .process-step {
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.process-step:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

html.dark .process-step:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.step-number {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  color: #2c3e50;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

html.dark .step-content h4 {
  color: #e0e0e0;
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
  color: #667eea;
}

html.dark .process-arrow {
  color: #81c784;
}

.cta-section {
  padding: 80px 0;
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  margin: 40px 0;
}

html.dark .cta-section {
  background: rgba(0, 0, 0, 0.1);
}

.cta-section h3 {
  color: #2c3e50;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

html.dark .cta-section h3 {
  color: #e0e0e0;
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  padding: 15px 40px !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  border-radius: 12px !important;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  transition: all 0.3s ease !important;
}

html.dark .cta-section .el-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
}

.cta-section .el-button:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4) !important;
}

html.dark .cta-section .el-button:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4) !important;
}

.home-footer {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  padding: 30px 40px;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  margin-top: 60px;
}

html.dark .home-footer {
  background: rgba(26, 26, 46, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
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
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
}

html.dark .footer-left span {
  color: #e0e0e0;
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
