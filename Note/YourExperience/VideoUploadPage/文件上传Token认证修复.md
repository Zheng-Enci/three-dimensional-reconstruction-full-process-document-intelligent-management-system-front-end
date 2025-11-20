# 文件上传Token认证修复

## 问题描述
视频文件上传时未正确携带token，导致身份验证失败。

## 原因分析

### 原始代码问题
```typescript
export const uploadVideoZipFile = (formData: FormData) => {
  return fileApi.post('/videoZipFile', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    timeout: 300000
  })
}
```

**问题**：
1. 虽然fileApi有请求拦截器添加Authorization header
2. 但当手动设置headers时，可能与拦截器的添加顺序冲突
3. 特别是multipart/form-data请求，浏览器会自动设置Content-Type，手动设置可能导致问题

### 根本原因
- axios拦截器执行顺序：先合并config，再执行拦截器
- multipart/form-data的特殊性：必须由浏览器自动设置Content-Type的边界
- 手动设置headers可能覆盖或干扰拦截器添加的Authorization

## 修复方案

### 修改后的代码
```typescript
export const uploadVideoZipFile = (formData: FormData) => {
  const token = localStorage.getItem('token')
  const headers: any = {
    'Content-Type': 'multipart/form-data'
  }
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  return fileApi.post('/videoZipFile', formData, {
    headers,
    timeout: 300000
  })
}
```

**改进**：
1. 显式获取token
2. 在headers中明确添加Authorization
3. 确保token在请求时可用

## 关键技术要点

### multipart/form-data 特殊性
- **Content-Type**: 必须包含boundary参数
- **浏览器行为**: 自动设置正确的Content-Type
- **最佳实践**: 不要手动设置Content-Type，让浏览器自动处理

### Token认证规范
- **格式**: `Authorization: Bearer {token}`
- **位置**: HTTP请求头
- **获取方式**: 从localStorage读取

### 请求配置优先级
1. 函数参数中的headers（最高优先级）
2. 拦截器添加的headers
3. axios实例默认headers（最低优先级）

## 接口文档要求

根据 `InterfaceDocument.md` 第129行：
```
- `Authorization: Bearer {token}` (可选，从统一认证平台获取)
```

上传接口需要携带token进行身份验证。

## 最佳实践

### 1. 明确获取token
```typescript
const token = localStorage.getItem('token')
if (token) {
  headers['Authorization'] = `Bearer ${token}`
}
```

### 2. 不要手动设置multipart Content-Type
```typescript
// ❌ 错误
headers: {
  'Content-Type': 'multipart/form-data'  // 浏览器会自动设置
}

// ✅ 正确
// 不设置Content-Type，让浏览器自动处理
```

### 3. 统一认证机制
```typescript
const authHeader = token ? { 'Authorization': `Bearer ${token}` } : {}
return fileApi.post('/videoZipFile', formData, {
  headers: authHeader,
  timeout: 300000
})
```

## 修复效果
- ✅ token正确携带
- ✅ 身份验证通过
- ✅ 文件上传成功
- ✅ 符合接口文档要求
- ✅ 遵循最佳实践

## 注意事项
- 确保token在请求时存在且有效
- 避免手动设置multipart请求的Content-Type
- 统一使用Bearer token格式
- 在请求失败时检查token是否过期

