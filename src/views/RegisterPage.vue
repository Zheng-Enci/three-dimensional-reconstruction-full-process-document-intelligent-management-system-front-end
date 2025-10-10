<template>
  <div class="register-container">
    <div class="page-header">
      <img src="/src/assets/AiWorkShop_icon.png" alt="AI工坊" class="logo" />
      <h1>三维重建全流程文件智慧管理系统</h1>
      <p>请填写注册信息</p>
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
      <el-button 
        :icon="isDark ? Sunny : Moon" 
        circle 
        @click="toggleTheme"
        class="theme-toggle"
        size="large"
        type="primary"
      />
    </div>
    
    <div class="register-card">
      <el-form
        ref="registerFormRef"
        :model="registerForm"
        :rules="registerRules"
        class="register-form"
        @submit.prevent="handleRegister"
      >
        <el-form-item prop="name">
          <el-input
            v-model="registerForm.name"
            placeholder="请输入姓名"
            size="large"
            :prefix-icon="User"
            clearable
          />
        </el-form-item>
        
        <el-form-item prop="studentId">
          <el-input
            v-model="registerForm.studentId"
            placeholder="请输入学号"
            size="large"
            :prefix-icon="User"
            clearable
          />
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="registerForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>
        
        <el-form-item prop="confirmPassword">
          <el-input
            v-model="registerForm.confirmPassword"
            type="password"
            placeholder="请再次输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            class="register-button"
            :loading="loading"
            @click="handleRegister"
          >
            {{ loading ? '注册中...' : '注册' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <div class="register-footer">
        <p>已有账号？<el-link type="primary" @click="goToLogin">立即登录</el-link></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { User, Lock, Sunny, Moon, ArrowLeft } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const userStore = useUserStore()
const { isDark, toggleTheme } = useTheme()

const registerFormRef = ref<FormInstance>()
const loading = ref(false)

const registerForm = reactive({
  name: '',
  studentId: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (_rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== registerForm.password) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

const registerRules: FormRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '姓名长度应在2-20字符之间', trigger: 'blur' }
  ],
  studentId: [
    { required: true, message: '请输入学号', trigger: 'blur' },
    { pattern: /^[2-3]\d{9}$/, message: '学号格式不正确（20-30开头的10位数字）', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度应在6-20字符之间', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleRegister = async () => {
  if (!registerFormRef.value) return
  
  await registerFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const result = await userStore.registerUser(
          registerForm.name,
          registerForm.studentId,
          registerForm.password
        )
        if (result.success) {
          ElMessage.success('注册成功，请登录')
          router.push('/login')
        } else {
          ElMessage.error(result.message || '注册失败')
        }
      } finally {
        loading.value = false
      }
    }
  })
}

const goToLogin = () => {
  router.push('/login')
}

const goToHome = () => {
  router.push('/')
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
  color: white;
}

html.dark .page-header {
  color: #e0e0e0;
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
  color: white;
  font-size: 14px;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.1);
  padding: 6px 12px;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

html.dark .welcome-text {
  color: #e0e0e0;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.theme-toggle-container {
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 15px;
  align-items: center;
}

.home-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  color: white !important;
  border-radius: 12px !important;
  padding: 12px 20px !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
}

html.dark .home-button {
  background: linear-gradient(135deg, #81c784 0%, #4caf50 100%) !important;
}

.home-button:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4) !important;
}

html.dark .home-button:hover {
  box-shadow: 0 8px 25px rgba(129, 199, 132, 0.4) !important;
}

.theme-toggle {
  background: #409eff !important;
  border: 2px solid #409eff !important;
  color: white !important;
  width: 50px;
  height: 50px;
  font-size: 18px;
}

html.dark .theme-toggle {
  background: #67c23a !important;
  border: 2px solid #67c23a !important;
}

.theme-toggle:hover {
  background: #66b1ff !important;
  border-color: #66b1ff !important;
  transform: scale(1.1);
}

html.dark .theme-toggle:hover {
  background: #85ce61 !important;
  border-color: #85ce61 !important;
}

.register-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

html.dark .register-card {
  background: rgba(45, 55, 72, 0.95);
  border: 1px solid rgba(45, 55, 72, 0.2);
}

.register-form {
  margin-bottom: 20px;
}

.register-button {
  width: 100%;
  height: 50px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 10px;
}

.register-footer {
  text-align: center;
  color: #666;
  font-size: 14px;
}

.register-footer .el-link {
  font-weight: 600;
}

@media (max-width: 768px) {
  .register-container {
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
  
  .register-card {
    padding: 20px 15px;
    margin: 5px;
    max-width: 100%;
  }
  
  .register-button {
    height: 45px;
    font-size: 14px;
  }
}
</style>
