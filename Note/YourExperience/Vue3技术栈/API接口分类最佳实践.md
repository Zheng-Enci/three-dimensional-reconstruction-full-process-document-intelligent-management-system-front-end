# API接口分类最佳实践

## 问题分析

将所有API接口集中在单一文件（如`auth.ts`）中，导致：
1. 文件过于庞大，难以管理
2. 认证接口和文件接口混杂在一起
3. 职责不清晰，违反单一职责原则
4. 难以扩展和维护

### 原始实现

```typescript
// src/api/auth.ts (单个文件包含所有接口)
export const login = ... // 认证接口
export const register = ... // 认证接口
export const uploadVideoZipFile = ... // 文件接口
export const downloadVideoZipFile = ... // 文件接口
```

**问题**：
- 不同类型接口混在一起
- 文件职责不清晰
- 难以分类管理

## 解决方案

### 1. 创建统一的配置文件

**文件**：`src/api/config.ts`

```typescript
import axios from 'axios'

export const authApi = axios.create({
  baseURL: 'http://10.0.48.168:7001/api/v1/students',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  timeout: 10000
})
```

**功能**：
- 统一管理axios实例
- 配置不同的baseURL
- 设置拦截器

### 2. 创建认证API文件

**文件**：`src/api/auth.api.ts`

```typescript
import { authApi } from './config'

export const login = (studentId: string, password: string) => {
  return authApi.post('/login', { studentId, password })
}

export const register = (name: string, studentId: string, password: string) => {
  return authApi.post('/register', { name, studentId, password })
}

export const verifyToken = (token: string) => {
  return authApi.post(`/validation-token?token=${token}`)
}

export const getStudentDatabaseId = (token: string) => {
  return authApi.get(`/get-student-database-table-id?token=${token}`)
}
```

**功能**：
- 统一管理认证相关接口
- 职责单一，只处理认证
- 易于查找和维护

### 3. 创建文件API文件

**文件**：`src/api/file.api.ts`

```typescript
import { fileApi } from './config'

export const uploadVideoZipFile = (formData: FormData) => {
  return fileApi.post('/videoZipFile', formData, {
    timeout: 300000
  })
}

export const getAllVideoZipFiles = () => {
  return fileApi.get('/videoZipFile/public/all')
}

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

**功能**：
- 统一管理文件相关接口
- 包括上传、下载、列表
- 职责明确

### 4. 创建统一的导出文件

**文件**：`src/api/auth.ts`

```typescript
export * from './auth.api'
export * from './file.api'
```

**功能**：
- 统一导出所有接口
- 保持导入路径不变
- 方便使用

## 文件结构

```
src/api/
├── config.ts          # 统一配置（axios实例、拦截器）
├── auth.api.ts        # 认证相关接口
├── file.api.ts        # 文件管理相关接口
└── auth.ts            # 统一导出（保持兼容）
```

## 关键技术要点

### 1. 单一职责原则

**认证API**（`auth.api.ts`）：
- 登录
- 注册
- Token验证
- 获取学生信息

**文件API**（`file.api.ts`）：
- 文件上传
- 文件下载
- 文件列表

### 2. 模块化设计

**优点**：
- 每个文件职责单一
- 易于查找和维护
- 便于测试
- 支持并行开发

### 3. 统一配置管理

**config.ts作用**：
- 创建axios实例
- 设置baseURL
- 配置拦截器
- 统一错误处理

### 4. 保持向后兼容

**auth.ts**：
```typescript
export * from './auth.api'
export * from './file.api'
```

**优点**：
- 不需要修改现有导入
- 渐进式重构
- 降低风险

## 使用方式

### 1. 认证接口

```typescript
import { login, register } from '@/api/auth'

const response = await login('studentId', 'password')
```

### 2. 文件接口

```typescript
import { uploadVideoZipFile, downloadVideoZipFile } from '@/api/auth'

const response = await uploadVideoZipFile(formData)
```

### 3. 分模块导入（推荐）

```typescript
import { login } from '@/api/auth.api'
import { uploadVideoZipFile } from '@/api/file.api'
```

## 最佳实践

### 1. 按功能分类

**推荐**：
- `auth.api.ts` - 认证
- `file.api.ts` - 文件
- `user.api.ts` - 用户
- `system.api.ts` - 系统

**不推荐**：
- `api.ts` - 所有接口混在一起
- `all.ts` - 命名不清晰

### 2. 统一命名规范

**文件命名**：
- `auth.api.ts`
- `file.api.ts`
- `user.api.ts`

**函数命名**：
- `login`
- `uploadVideoZipFile`
- `downloadVideoZipFile`

### 3. 配置分离

**优点**：
- 易于修改baseURL
- 便于环境切换
- 统一管理超时时间

### 4. 拦截器复用

**请求拦截器**：
- 自动添加Token
- 处理FormData
- 统一请求头

**响应拦截器**：
- 统一响应格式
- 处理401错误
- 统一错误处理

## 扩展建议

### 未来可能的分类

```
src/api/
├── config.ts
├── auth.api.ts
├── file.api.ts
├── user.api.ts           # 用户相关
├── system.api.ts         # 系统配置
├── process.api.ts        # 流程管理
└── report.api.ts         # 报表统计
```

## 注意事项

1. **避免循环引用**
   - 配置文件不能导入接口文件
   - 接口文件可以导入配置文件

2. **统一错误处理**
   - 在config.ts中统一处理
   - 每个接口无需单独处理

3. **保持导出简洁**
   - 使用`export *`批量导出
   - 便于管理和查找

## 相关文档

- Vue3 Composition API：https://vuejs.org/guide/introduction.html
- Axios官方文档：https://axios-http.com/
- TypeScript模块系统：https://www.typescriptlang.org/docs/handbook/modules.html
- 单一职责原则：https://en.wikipedia.org/wiki/Single-responsibility_principle

