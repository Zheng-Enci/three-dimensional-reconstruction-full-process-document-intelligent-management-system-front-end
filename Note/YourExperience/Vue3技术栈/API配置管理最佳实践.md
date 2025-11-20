# API配置管理最佳实践

## 问题分析

在页面组件中直接硬编码服务器IP地址，导致：
1. IP地址分散在多个文件中
2. 难以统一管理和修改
3. 违反DRY原则（Don't Repeat Yourself）
4. 不利于环境切换（开发/测试/生产）

### 原始实现

```typescript
const downloadUrl = `http://10.0.48.241:8080/api/videoZipFile/download?videoZipFileName=${encodeURIComponent(zipFileName)}`

const response = await fetch(downloadUrl, {
  method: 'GET',
  headers: {
    'token': token || ''
  }
})
```

**问题**：
- 硬编码IP地址
- 不便于修改
- 违反单一数据源原则

## 解决方案

### 1. 统一API配置

在`src/api/auth.ts`中统一管理所有API配置：

```typescript
const authApi = axios.create({
  baseURL: 'http://10.0.48.168:7001/api/v1/students',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  timeout: 10000
})
```

### 2. 封装下载接口

在`src/api/auth.ts`中封装下载方法：

```typescript
export const downloadVideoZipFile = async (zipFileName: string) => {
  try {
    const token = localStorage.getItem('token')
    const response = await fileApi.get(`/videoZipFile/download?videoZipFileName=${encodeURIComponent(zipFileName)}`, {
      headers: {
        token: token || ''
      },
      responseType: 'blob'
    })
    
    return { success: true, data: response.data }
  } catch (error: any) {
    if (error.response?.status === 204) {
      return { success: false, message: '下载可能被浏览器插件拦截', status: 204 }
    }
    
    if (!error.response?.ok && error.response?.status !== 204) {
      let errorMessage = '下载文件失败'
      try {
        const errorData = JSON.parse(await error.response.text())
        errorMessage = errorData.message || errorMessage
      } catch {
        errorMessage = error.response?.data?.message || errorMessage
      }
      return { success: false, message: errorMessage }
    }
    
    return { success: false, message: error.message || '下载文件失败' }
  }
}
```

### 3. 页面组件使用

在`VideoListPage.vue`中导入使用：

```typescript
import { getAllVideoZipFiles, downloadVideoZipFile } from '@/api/auth'

const handleDownload = async (zipFileName: string) => {
  try {
    const response = await downloadVideoZipFile(zipFileName) as any
    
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
    link.download = zipFileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    ElMessage.success('文件下载成功')
  } catch (error: any) {
    ElMessage.error(error.message || '下载文件失败')
  }
}
```

## 关键特性

### 1. 统一配置管理

**优点**：
- 所有API配置集中在一处
- 易于修改和维护
- 便于环境切换

**实现位置**：`src/api/auth.ts`

### 2. axios实例化

```typescript
const authApi = axios.create({
  baseURL: 'http://10.0.48.168:7001/api/v1/students',
  timeout: 10000
})

const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  timeout: 10000
})
```

**优点**：
- 复用配置
- 统一超时设置
- 简化API调用

### 3. 请求拦截器

```typescript
fileApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type']
    }
    return config
  }
)
```

**功能**：
- 自动添加Token
- 自动处理FormData
- 统一请求预处理

### 4. 响应拦截器

```typescript
fileApi.interceptors.response.use(
  (response) => {
    if (response.config.responseType === 'blob') {
      return response
    }
    const { code, message, data } = response.data
    if (code === 200) {
      return { success: true, data, message } as any
    } else {
      return { success: false, message, data: null } as any
    }
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    const errorMessage = error.response?.data?.message || '请求失败'
    return Promise.reject({ success: false, message: errorMessage })
  }
)
```

**功能**：
- 统一响应格式
- 自动处理401错误
- 统一错误处理

## 最佳实践

### 1. 避免硬编码

**不推荐**：
```typescript
const downloadUrl = `http://10.0.48.241:8080/api/videoZipFile/download`
```

**推荐**：
```typescript
import { downloadVideoZipFile } from '@/api/auth'
const response = await downloadVideoZipFile(zipFileName)
```

### 2. 使用axios实例

**不推荐**：
```typescript
await fetch('http://10.0.48.241:8080/api/...')
```

**推荐**：
```typescript
const fileApi = axios.create({ baseURL: 'http://10.0.48.241:8080/api' })
await fileApi.get('/...')
```

### 3. 统一错误处理

**实现**：通过拦截器统一处理

### 4. 环境配置

**建议**：创建环境配置文件

```typescript
const config = {
  development: {
    authApiBaseURL: 'http://10.0.48.168:7001/api/v1/students',
    fileApiBaseURL: 'http://10.0.48.241:8080/api'
  },
  production: {
    authApiBaseURL: 'https://api.example.com/api/v1/students',
    fileApiBaseURL: 'https://api.example.com/api'
  }
}
```

## 相关文档

- Element Plus官方文档：https://element-plus.org/
- Axios文档：https://axios-http.com/
- Vue3 Composition API：https://vuejs.org/guide/introduction.html
- TypeScript官方文档：https://www.typescriptlang.org/docs/

