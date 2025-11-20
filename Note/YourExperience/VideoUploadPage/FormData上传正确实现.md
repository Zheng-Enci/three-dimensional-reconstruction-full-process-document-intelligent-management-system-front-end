# FormData上传正确实现

## 问题描述
Spring Boot返回错误：`videoZipFileName: null`, `videoZipFile: null`

## 错误原因
手动设置了`Content-Type: multipart/form-data`，导致请求格式错误。

## multipart/form-data特殊性

### 浏览器自动行为
- 浏览器会自动设置Content-Type
- 浏览器会自动添加boundary参数
- 手动设置会破坏请求格式

### 错误示例
```typescript
headers: {
  'Content-Type': 'multipart/form-data'  // ❌ 缺少boundary
}
```

### 正确示例
```typescript
headers: {
  'Authorization': `Bearer ${token}`
  // 不设置Content-Type，让浏览器自动处理
}
```

## 正确实现

### 完整的上传函数
```typescript
export const uploadVideoZipFile = (formData: FormData) => {
  const token = localStorage.getItem('token')
  
  return fileApi.post('/videoZipFile', formData, {
    headers: token ? {
      'Authorization': `Bearer ${token}`
    } : {},
    timeout: 300000
  })
}
```

### 创建FormData
```typescript
const formData = new FormData()
formData.append('videoZipFileName', uploadForm.fileName)
formData.append('videoZipFile', selectedFile.value)
```

## 关键技术要点

### 1. axios自动处理
当发送FormData时，axios会自动：
- 设置正确的Content-Type
- 添加boundary参数
- 正确编码multipart数据

### 2. 手动设置的限制
如果手动设置Content-Type：
- 无法获取正确的boundary
- 请求格式不符合multipart标准
- 后端无法解析请求

### 3. Token认证
```typescript
headers: token ? {
  'Authorization': `Bearer ${token}`
} : {}
```
只设置认证信息，不干扰multipart处理。

## 最佳实践

### ✅ 正确做法
```typescript
axios.post('/upload', formData, {
  headers: {
    'Authorization': 'Bearer token'  // 只设置必要的headers
  }
})
```

### ❌ 错误做法
```typescript
axios.post('/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data'  // 手动设置会出错
  }
})
```

## 总结
- 永远不要手动设置multipart的Content-Type
- 让浏览器/axios自动处理boundary
- 只设置必要的认证headers
- Spring Boot验证才会正确接收参数
