# Bad Authority 错误分析

## 错误信息
```
Status: 400 Bad Request
Message: "Bad authority"
```

## 请求分析

### 请求头（正确部分）
- ✅ Authorization: Bearer {token} - Token已正确携带
- ✅ Content-Type: multipart/form-data - 内容类型正确
- ✅ 文件大小：37MB（在2GB限制内）
- ✅ FormData参数：videoZipFileName 和 videoZipFile

### 错误原因推测
1. **后端无法验证统一认证平台的token**
   - Token来自统一认证平台（10.0.48.168:7001）
   - 业务后端（10.0.48.241:8080）可能无法直接验证
   - 需要先通过统一认证平台验证token，获取学生数据库ID

2. **Token验证方式不匹配**
   - 后端可能期望通过query参数传递token
   - 或者后端需要先调用统一认证平台验证接口

3. **统一认证平台与业务后端集成问题**
   - 业务后端需要配置统一认证平台的验证
   - 或者前端需要先获取学生数据库ID

## 可能解决方案

### 方案1：使用Query参数传递Token
```typescript
export const uploadVideoZipFile = (formData: FormData) => {
  const token = localStorage.getItem('token')
  const headers: any = {}
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
    return fileApi.post(`/videoZipFile?token=${token}`, formData, {
      headers,
      timeout: 300000
    })
  }
  
  return fileApi.post('/videoZipFile', formData, {
    headers,
    timeout: 300000
  })
}
```

### 方案2：先验证Token再上传
```typescript
const uploadVideoZipFile = async (formData: FormData) => {
  const token = localStorage.getItem('token')
  
  if (token) {
    try {
      const verifyResult = await verifyToken(token)
      if (!verifyResult.success) {
        throw new Error('Token无效')
      }
    } catch (error) {
      throw new Error('Token验证失败')
    }
  }
  
  return fileApi.post('/videoZipFile', formData, {
    headers: token ? { 'Authorization': `Bearer ${token}` } : {},
    timeout: 300000
  })
}
```

### 方案3：获取学生数据库ID
根据接口文档，可能需要先获取学生数据库ID，作为身份标识：
```typescript
const uploadVideoZipFile = async (formData: FormData) => {
  const token = localStorage.getItem('token')
  
  if (!token) {
    throw new Error('未登录')
  }
  
  const dbIdResult = await getStudentDatabaseId(token)
  if (!dbIdResult.success) {
    throw new Error('无法获取用户ID')
  }
  
  const headers: any = {}
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  return fileApi.post('/videoZipFile', formData, {
    headers,
    timeout: 300000
  })
}
```

## 实际错误原因

### 错误信息分析
从最新的后端错误日志可以看到：
```
videoZipFileName: null
videoZipFile: null
```

**真正的问题**：Spring Boot收不到FormData参数，因为手动设置了Content-Type导致请求格式错误。

### 根本原因
multipart/form-data请求的特殊性：
- **必须由浏览器自动设置Content-Type**，包括boundary参数
- 手动设置会破坏请求格式
- Spring Boot无法解析错误的请求

### 修复方案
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

**关键点**：
1. 不设置Content-Type，让浏览器自动处理
2. 只设置Authorization header
3. 让axios自动处理multipart边界

### 为什么之前会失败
```typescript
const headers: any = {
  'Content-Type': 'multipart/form-data'  // ❌ 错误
}
```
手动设置Content-Type但没有设置boundary，导致后端无法解析。

## 接口文档要求
根据InterfaceDocument.md第129行：
```
Authorization: Bearer {token} (可选)
```
token携带正确，但Content-Type处理错误。

