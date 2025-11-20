# @ModelAttribute正确实现

## 后端代码分析
```java
@PostMapping
public ApiResponse<String> uploadVideoZipFile(
    @ModelAttribute @Valid UploadVideoZipFileDTO uploadVideoZipFileDTO,
    @RequestHeader("Authorization") String token
)
```

### 关键点
1. **@ModelAttribute**: 期望接收form-data格式
2. **DTO字段**: `videoZipFileName`和`videoZipFile`
3. **Authorization**: 从请求头获取

## 前端正确实现

### FormData创建
```typescript
const formData = new FormData()
formData.append('videoZipFileName', uploadForm.fileName)
formData.append('videoZipFile', selectedFile.value)
```

**参数名必须匹配DTO字段名！**

### API调用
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

**关键要点**：
- ❌ **不要**使用transformRequest
- ✅ 让axios自动处理FormData
- ✅ 只设置Authorization header
- ✅ 拦截器会自动删除Content-Type

## 常见错误

### ❌ 错误1: 使用transformRequest
```typescript
transformRequest: [(data) => data]  // 阻止axios自动处理
```

### ❌ 错误2: 手动设置Content-Type
```typescript
headers: {
  'Content-Type': 'multipart/form-data'  // 缺少boundary
}
```

### ❌ 错误3: 参数名不匹配
```typescript
formData.append('fileName', name)  // DTO字段是videoZipFileName
```

## 正确配置检查清单

### 1. fileApi配置
```typescript
const fileApi = axios.create({
  baseURL: 'http://10.0.48.241:8080/api',
  timeout: 10000
  // 不设置默认Content-Type
})
```

### 2. 拦截器配置
```typescript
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
```

### 3. 上传函数配置
```typescript
return fileApi.post('/videoZipFile', formData, {
  headers: token ? {
    'Authorization': `Bearer ${token}`
  } : {},
  timeout: 300000
})
```

## 为什么transformRequest会失败

### axios默认行为
- 检测到FormData时自动设置Content-Type
- 自动添加boundary参数
- 正确序列化multipart数据

### transformRequest影响
- 阻止axios的默认处理
- 可能导致数据格式错误
- Spring Boot无法解析参数

## 验证方法
1. FormData参数名与DTO字段名完全一致
2. Authorization header正确携带
3. 不手动设置Content-Type
4. 不使用transformRequest
5. 让axios自动处理FormData

## 总结
- ✅ 使用FormData添加参数（字段名与DTO一致）
- ✅ 只设置Authorization header
- ✅ 拦截器自动处理Content-Type
- ✅ 不使用transformRequest
- ✅ 让axios自动处理multipart序列化

