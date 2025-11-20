# FormData上传最终修复方案

## 问题根源
后端持续收到`null`参数，说明FormData根本没有被正确发送。

## 原因分析

### 1. fileApi默认Content-Type冲突
```typescript
// ❌ 错误配置
const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  headers: {
    'Content-Type': 'application/json'  // 这会干扰FormData
  }
})
```

### 2. 拦截器顺序问题
- fileApi拦截器会添加Authorization
- 但可能保留错误的Content-Type
- 导致请求格式混乱

## 完整修复方案

### 1. 移除fileApi默认headers
```typescript
const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  timeout: 10000
  // 不设置默认headers
})
```

### 2. 在拦截器中智能处理FormData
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

### 3. 上传函数添加transformRequest
```typescript
export const uploadVideoZipFile = (formData: FormData) => {
  const token = localStorage.getItem('token')
  
  return fileApi.post('/videoZipFile', formData, {
    headers: token ? {
      'Authorization': `Bearer ${token}`
    } : {},
    timeout: 300000,
    transformRequest: [(data) => data]
  })
}
```

## 关键技术要点

### transformRequest的作用
- 阻止axios自动序列化数据
- 保持FormData的原始格式
- 确保数据不被转换为字符串

### 为什么需要删除Content-Type
- FormData需要浏览器自动设置boundary
- 手动设置会缺少boundary参数
- 删除后浏览器会正确处理

### 拦截器优先处理
```typescript
if (config.data instanceof FormData) {
  delete config.headers['Content-Type']
}
```
确保FormData请求时自动清理Content-Type。

## 总结
- 移除fileApi默认headers
- 在拦截器中检测FormData并删除Content-Type
- 添加上传token支持
- 使用transformRequest保持数据原样
- 让浏览器/axios自动处理multipart边界
