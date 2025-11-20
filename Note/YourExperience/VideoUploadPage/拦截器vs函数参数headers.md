# 拦截器vs函数参数headers冲突

## 问题分析
后端收不到token，因为headers设置存在冲突。

## 当前实现（有问题）

### 双重设置Authorization
```typescript
// 在函数中设置
export const uploadVideoZipFile = (formData: FormData) => {
  const token = localStorage.getItem('token')
  
  return fileApi.post('/videoZipFile', formData, {
    headers: token ? {
      'Authorization': `Bearer ${token}`  // ❌ 冗余设置
    } : {},
    timeout: 300000
  })
}

// 在拦截器中也会设置
fileApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`  // ❌ 重复设置
  }
})
```

## 问题根源

### 执行顺序冲突
1. 函数参数中的headers
2. 拦截器修改headers
3. 如果拦截器修改了config，可能覆盖函数参数

### Content-Type删除的影响
```typescript
if (config.data instanceof FormData) {
  delete config.headers['Content-Type']  // 可能影响后续headers设置
}
```

## 正确实现

### 单一职责原则
让拦截器统一处理Authorization，函数只处理业务逻辑：
```typescript
export const uploadVideoZipFile = (formData: FormData) => {
  return fileApi.post('/videoZipFile', formData, {
    timeout: 300000
  })
}
```

拦截器自动添加Authorization：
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

## 为什么这样可以工作

### axios的headers合并机制
1. 函数参数中不设置headers
2. 拦截器读取token并添加Authorization
3. 拦截器检测FormData并删除Content-Type
4. axios自动为FormData设置正确的Content-Type（含boundary）

### 执行流程
```
上传函数调用
  ↓
fileApi.post()创建config
  ↓
拦截器执行
  ├─ 添加Authorization
  └─ 删除Content-Type（如果是FormData）
  ↓
axios发送请求
  ├─ 自动设置multipart Content-Type（含boundary）
  └─ 包含Authorization header
```

## 最佳实践

### ✅ 正确做法：单一职责
```typescript
// 拦截器统一处理认证
fileApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }
  return config
})

// 上传函数专注业务
export const uploadVideoZipFile = (formData: FormData) => {
  return fileApi.post('/videoZipFile', formData, {
    timeout: 300000
  })
}
```

### ❌ 错误做法：双重设置
```typescript
// 函数中设置
headers: token ? {
  'Authorization': `Bearer ${token}`  // 冗余
} : {}

// 拦截器也设置
config.headers.Authorization = `Bearer ${token}`  // 冲突
```

## 总结
- ✅ 让拦截器统一处理认证
- ✅ 函数参数只设置业务配置（如timeout）
- ✅ 避免在函数和拦截器中重复设置headers
- ✅ 单一职责：拦截器负责认证，函数负责业务
