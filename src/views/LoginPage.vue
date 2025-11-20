<template>
  <div class="login-container">
    <div class="page-header">
      <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="logo" />
      <h1>三维重建全流程文件智慧管理系统</h1>
      <p>请使用学号和密码登录</p>
      <div class="user-info" v-if="userStore.userName">
        <span class="welcome-text">欢迎，{{ userStore.userName }}</span>
      </div>
    </div>
    
    <div class="theme-toggle-container">
      <el-button 
        :icon="ArrowLeft" 
        @click="goToHome"
        class="home-button"
        size="large"
        type="primary"
      >
        返回首页
      </el-button>
      <img 
        src="/src/assets/AiWorkShop_icon.png" 
        alt="主题切换" 
        @click="toggleTheme"
        class="theme-toggle-icon"
      />
    </div>
    
    <div class="login-card">
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        @submit.prevent="handleLogin"
      >
        <el-form-item prop="studentId">
          <el-input
            v-model="loginForm.studentId"
            placeholder="请输入学号"
            size="large"
            :prefix-icon="User"
            clearable
          />
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>
        
        <el-form-item>
          <el-checkbox v-model="loginForm.rememberMe">记住我</el-checkbox>
        </el-form-item>
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            class="login-button"
            :loading="loading"
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <div class="login-footer">
        <p class="auth-notice">
          本项目已接入AI坊统一认证平台，如果没有账号请前往
          <el-link 
            type="primary" 
            href="http://10.0.48.168:8083/" 
            target="_blank"
            class="register-link"
          >
            http://10.0.48.168:8083/
          </el-link>
          注册
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { User, Lock, ArrowLeft } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const userStore = useUserStore()
const { toggleTheme } = useTheme()

const loginFormRef = ref<FormInstance>()
const loading = ref(false)

const loginForm = reactive({
  studentId: '',
  password: '',
  rememberMe: false
})

const loginRules: FormRules = {
  studentId: [
    { required: true, message: '请输入学号', trigger: 'blur' },
    { pattern: /^[2-3]\d{9}$/, message: '学号格式不正确（20-30开头的10位数字）', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度应在6-20字符之间', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const result = await userStore.loginUser(loginForm.studentId, loginForm.password)
        if (result.success) {
          ElMessage.success('登录成功')
          router.push('/navigation')
        } else {
          ElMessage.error(result.message || '登录失败')
        }
      } finally {
        loading.value = false
      }
    }
  })
}

const goToHome = () => {
  router.push('/')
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

.login-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #fdf6e3;
}

.login-container::before {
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

html.dark .login-container {
  background: #050510;
}

html.dark .login-container::before {
  background: 
    radial-gradient(circle at 20% 30%, rgba(147, 255, 250, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(111, 82, 255, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 40% 50%, rgba(144, 238, 144, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #050510 0%, #0a0e27 50%, #1a1f3a 100%);
}

.login-container::after {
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

html.dark .login-container::after {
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

.page-header {
  position: relative;
  z-index: 10;
  text-align: center;
  margin-bottom: 40px;
  color: #0d0d0d;
}

html.dark .page-header {
  color: #ffffff;
}

.logo {
  width: 80px;
  height: 80px;
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 28px;
  margin-bottom: 10px;
  font-weight: 600;
}

.page-header p {
  font-size: 16px;
  opacity: 0.9;
}

.user-info {
  margin-top: 10px;
}

.welcome-text {
  color: white !important;
  font-size: 14px;
  font-weight: 500;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%);
  padding: 6px 12px;
  border-radius: 15px;
  border: none;
  box-shadow: 0 4px 15px rgba(74, 95, 199, 0.4);
}

html.dark .welcome-text {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%);
  box-shadow: 0 4px 15px rgba(129, 199, 132, 0.3);
}

.theme-toggle-container {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  display: flex;
  gap: 15px;
  align-items: center;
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

.login-card {
  position: relative;
  z-index: 10;
  background: transparent;
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 40px var(--rc-shadow-light);
  border: 1px solid var(--rc-card-border);
  width: 100%;
  max-width: 400px;
  transition: all 0.3s ease;
}

.login-form {
  margin-bottom: 20px;
}

.login-button {
  width: 100%;
  height: 54px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 16px;
  position: relative !important;
  overflow: hidden !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  background: linear-gradient(135deg, #4a5fc7 0%, #5d3d7a 100%) !important;
  border: none !important;
  box-shadow: 0 8px 25px rgba(74, 95, 199, 0.5),
              0 0 15px rgba(74, 95, 199, 0.3) !important;
}

html.dark .login-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4),
              0 0 15px rgba(129, 199, 132, 0.2) !important;
}

.login-button::before {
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

.login-button:hover::before {
  width: 400px;
  height: 400px;
}

.login-button:hover {
  transform: translateY(-3px) scale(1.01) !important;
  box-shadow: 0 12px 35px rgba(74, 95, 199, 0.6),
              0 0 25px rgba(74, 95, 199, 0.4),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

html.dark .login-button:hover {
  box-shadow: 0 12px 35px rgba(129, 199, 132, 0.5),
              0 0 25px rgba(129, 199, 132, 0.3),
              0 5px 10px rgba(0, 0, 0, 0.2) !important;
}

.login-footer {
  text-align: center;
  margin-top: 20px;
}

.auth-notice {
  color: #666;
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
}

html.dark .auth-notice {
  color: rgba(255, 255, 255, 0.8);
}

.register-link {
  font-weight: 600;
  text-decoration: none;
  margin: 0 4px;
}

.register-link:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .login-container {
    padding: 10px;
  }
  
  .page-header {
    margin-bottom: 20px;
  }
  
  .page-header h1 {
    font-size: 20px;
  }
  
  .logo {
    width: 50px;
    height: 50px;
  }
  
  .page-header p {
    font-size: 12px;
  }
  
  .welcome-text {
    font-size: 12px;
    padding: 4px 8px;
  }
  
  .theme-toggle-container {
    top: 10px;
    right: 10px;
    flex-direction: column;
    gap: 10px;
  }
  
  .home-button {
    padding: 8px 16px !important;
    font-size: 12px !important;
  }
  
  .theme-toggle {
    width: 35px;
    height: 35px;
    font-size: 14px;
  }
  
  .login-card {
    padding: 20px 15px;
    margin: 5px;
    max-width: 100%;
  }
  
  .login-button {
    height: 45px;
    font-size: 14px;
  }
}
</style>