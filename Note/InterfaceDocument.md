# 三维重建全流程文件智慧管理系统 API 接口文档

## 1. 概述

本文档描述了三维重建全流程文件智慧管理系统的RESTful API接口规范。系统采用Spring Boot 3.5.5框架开发，目前提供用户管理功能，支持用户注册、登录等基础功能。

### 1.1 技术栈
- **后端框架**: Spring Boot 3.5.5
- **Java版本**: Java 21
- **数据库**: PostgreSQL 12+
- **ORM框架**: Spring Data JPA + Hibernate
- **安全认证**: JWT Token + Spring Security
- **数据验证**: Spring Boot Validation + Jakarta Validation
- **API规范**: RESTful API
- **文档标准**: OpenAPI 3.0
- **构建工具**: Maven 3.6+
- **代码简化**: Lombok

### 1.2 基础信息
- **Base URL**: `http://localhost:8080/api`
- **Content-Type**: `application/json`
- **认证方式**: Bearer Token (JWT)
- **数据库**: PostgreSQL (端口: 5432)
- **应用端口**: 8080

## 2. 通用响应格式

所有API接口均采用统一的响应格式：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 2.1 响应状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 客户端请求错误 |
| 401 | 未授权访问 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 3. 用户管理接口

### 3.1 用户注册

**接口描述**: 用户注册新账号

**请求信息**:
- **URL**: `POST /api/users`
- **Headers**: `Content-Type: application/json`

**请求参数**:
```json
{
  "name": "张三",
  "studentId": "20240101001",
  "password": "123456"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 | 验证规则 |
|--------|------|------|------|----------|
| name | String | 是 | 用户姓名 | 长度2-20字符，不能为空 |
| studentId | String | 是 | 学号 | 格式：20-30开头的10位数字，不能为空 |
| password | String | 是 | 密码 | 长度6-20字符，不能为空 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": null
}
```

**错误响应**:
```json
{
  "code": 400,
  "message": "注册失败",
  "data": null
}
```

**可能的错误信息**:
- `姓名不能为空` - 姓名字段为空
- `姓名长度必须在 2 - 20 之间` - 姓名长度不符合要求
- `学号不能为空` - 学号字段为空
- `学号格式不正确` - 学号格式不符合20-30开头的10位数字要求
- `密码不能为空` - 密码字段为空
- `密码长度必须在 6 - 20 之间` - 密码长度不符合要求
- `学号已存在` - 注册时学号已被使用
- `注册失败` - 系统内部错误

### 3.2 用户登录

**接口描述**: 用户登录获取访问令牌

**请求信息**:
- **URL**: `POST /api/users/login`
- **Headers**: `Content-Type: application/json`

**请求参数**:
```json
{
  "studentId": "20240101001",
  "password": "123456"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 | 验证规则 |
|--------|------|------|------|----------|
| studentId | String | 是 | 学号 | 格式：20-30开头的10位数字，不能为空 |
| password | String | 是 | 密码 | 长度6-20字符，不能为空 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**错误响应**:
```json
{
  "code": 400,
  "message": "该学号不存在",
  "data": null
}
```

**可能的错误信息**:
- `学号不能为空` - 学号字段为空
- `学号格式不正确` - 学号格式不符合20-30开头的10位数字要求
- `密码不能为空` - 密码字段为空
- `密码长度必须在 6 - 20 之间` - 密码长度不符合要求
- `该学号不存在` - 学号不存在
- `密码错误` - 密码错误

### 3.3 根据Token查询姓名

**接口描述**: 根据JWT Token查询用户姓名

**请求信息**:
- **URL**: `GET /api/users/name/{token}`
- **Headers**: `Content-Type: application/json`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 | 验证规则 |
|--------|------|------|------|----------|
| token | String | 是 | JWT令牌 | 有效的JWT格式 |

**请求示例**:
```
GET /api/users/name/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": "张三"
}
```

**错误响应**:
```json
{
  "code": 401,
  "message": "token 无效或已过期",
  "data": null
}
```

**可能的错误信息**:
- `token 无效或已过期` - Token格式错误、签名无效或已过期

### 3.4 Token验证

**接口描述**: 验证JWT Token是否有效

**请求信息**:
- **URL**: `GET /api/users/verifyToken/{token}`
- **Headers**: `Content-Type: application/json`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 | 验证规则 |
|--------|------|------|------|----------|
| token | String | 是 | JWT令牌 | 有效的JWT格式 |

**请求示例**:
```
GET /api/users/verifyToken/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": ""
}
```

**错误响应**:
```json
{
  "code": 401,
  "message": "token 无效或已过期",
  "data": null
}
```

**可能的错误信息**:
- `token 无效或已过期` - Token格式错误、签名无效或已过期

## 4. 文件管理接口

### 4.1 视频压缩包上传

**接口描述**: 上传视频压缩包文件到系统

**请求信息**:
- **URL**: `POST /api/videoZipFile`
- **Headers**: `Content-Type: multipart/form-data`, `Authorization: Bearer {token}`

**请求参数**:
```
videoZipFileName: 视频压缩包名称 (String, 必填)
videoZipFile: 视频压缩包文件 (MultipartFile, 必填)
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 | 验证规则 |
|--------|------|------|------|----------|
| videoZipFileName | String | 是 | 视频压缩包名称 | 不能为空 |
| videoZipFile | MultipartFile | 是 | 视频压缩包文件 | 不能为空，最大2GB |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": "上传成功"
}
```

**错误响应**:
```json
{
  "code": 400,
  "message": "视频压缩包名字不能为空",
  "data": null
}
```

**可能的错误信息**:
- `视频压缩包名字不能为空` - 视频压缩包名称为空
- `视频压缩包文件不能为空` - 视频压缩包文件为空
- `token 无效或已过期` - Token验证失败
- `文件上传失败` - 文件保存到服务器失败
- `文件大小超过限制` - 文件大小超过2GB限制

**注意事项**:
- 需要JWT Token认证
- 文件大小限制为2GB
- 文件会保存到服务器的uploads/videos目录
- 上传成功后会在数据库中记录文件信息

## 5. 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 客户端请求错误（参数验证失败、业务逻辑错误等） |
| 401 | 未授权访问（Token无效或过期） |
| 403 | 禁止访问（权限不足） |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

### 4.1 常见错误信息
| 错误信息 | 说明 | 解决方案 |
|----------|------|----------|
| 姓名不能为空 | 注册时姓名字段为空 | 填写用户姓名 |
| 姓名长度必须在 2 - 20 之间 | 姓名长度不符合要求 | 调整姓名长度为2-20字符 |
| 学号不能为空 | 学号字段为空 | 填写学号 |
| 学号格式不正确 | 学号格式不符合要求 | 使用20-30开头的10位数字格式 |
| 密码不能为空 | 密码字段为空 | 填写密码 |
| 密码长度必须在 6 - 20 之间 | 密码长度不符合要求 | 调整密码长度为6-20字符 |
| 学号已存在 | 注册时学号已被使用 | 使用其他学号或联系管理员 |
| 注册失败 | 系统内部错误 | 检查网络连接或联系管理员 |
| 该学号不存在 | 登录时学号不存在 | 检查学号是否正确或先注册账号 |
| 密码错误 | 登录时密码不正确 | 检查密码是否正确 |
| token 无效或已过期 | Token验证失败或根据Token查询姓名失败 | 重新登录获取新的Token |

## 5. 接口调用示例

### 5.1 用户注册示例

```javascript
const registerResponse = await fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: '张三',
    studentId: '20240101001',
    password: '123456'
  })
});

const registerResult = await registerResponse.json();
console.log(registerResult);
```

### 5.2 用户登录示例

```javascript
const loginResponse = await fetch('/api/users/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    studentId: '20240101001',
    password: '123456'
  })
});

const loginResult = await loginResponse.json();
if (loginResult.code === 200) {
  const token = loginResult.data;
  console.log('登录成功，Token:', token);
  // 保存Token用于后续请求
  localStorage.setItem('token', token);
}
```

### 5.3 根据Token查询姓名示例

```javascript
const token = localStorage.getItem('token');

const nameResponse = await fetch(`/api/users/name/${token}`, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
});

const nameResult = await nameResponse.json();
if (nameResult.code === 200) {
  const name = nameResult.data;
  console.log('查询到的姓名:', name);
} else {
  console.error('查询失败:', nameResult.message);
}
```

### 5.4 Token验证示例

```javascript
const token = localStorage.getItem('token');

const verifyResponse = await fetch(`/api/users/verifyToken/${token}`, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
});

const verifyResult = await verifyResponse.json();
if (verifyResult.code === 200) {
  console.log('Token有效');
} else {
  console.error('Token无效或已过期:', verifyResult.message);
  // 清除本地存储的Token
  localStorage.removeItem('token');
  // 跳转到登录页面
  window.location.href = '/login';
}
```

### 5.5 视频压缩包上传示例

```javascript
const token = localStorage.getItem('token');

// 创建FormData对象
const formData = new FormData();
formData.append('videoZipFileName', 'video_collection.zip');
formData.append('videoZipFile', fileInput.files[0]); // fileInput是文件输入元素

const uploadResponse = await fetch('/api/videoZipFile', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
    // 注意：不要设置Content-Type，让浏览器自动设置multipart/form-data
  },
  body: formData
});

const uploadResult = await uploadResponse.json();
if (uploadResult.code === 200) {
  console.log('上传成功:', uploadResult.data);
} else {
  console.error('上传失败:', uploadResult.message);
}
```

### 5.6 使用Token的请求示例

```javascript
const token = localStorage.getItem('token');

const protectedResponse = await fetch('/api/protected-endpoint', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
});
```

## 6. 数据模型

### 6.1 用户实体 (User)

```json
{
  "id": 1,
  "name": "张三",
  "studentId": "20240101001",
  "password": "加密后的密码"
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | Integer | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| name | String | 用户姓名 | NOT NULL, 长度2-20字符 |
| studentId | String | 学号 | NOT NULL, UNIQUE, 20-30开头的10位数字 |
| password | String | 密码(BCrypt加密) | NOT NULL, 长度6-20字符 |

### 6.2 注册请求 (RegisterDTO)

```json
{
  "name": "张三",
  "studentId": "20240101001",
  "password": "123456"
}
```

**验证规则**:
- `name`: 必填，长度2-20字符
- `studentId`: 必填，格式：20-30开头的10位数字
- `password`: 必填，长度6-20字符

### 6.3 登录请求 (LoginDTO)

```json
{
  "studentId": "20240101001",
  "password": "123456"
}
```

**验证规则**:
- `studentId`: 必填，格式：20-30开头的10位数字
- `password`: 必填，长度6-20字符

### 6.4 视频压缩包实体 (VideoZipFile)

```json
{
  "id": 1,
  "studentTableId": 1,
  "zipFileName": "video_collection.zip",
  "zipFilePath": "uploads/videos/20250127-TuLou-abc123.zip",
  "uploadTime": "2025-01-27T10:30:00",
  "processStudentTableId": null
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | Long | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| studentTableId | Long | 上传学生表ID | NOT NULL |
| zipFileName | String | 压缩包名称 | NOT NULL |
| zipFilePath | String | 压缩包存储路径 | NOT NULL |
| uploadTime | LocalDateTime | 上传时间 | NOT NULL, 自动生成 |
| processStudentTableId | Long | 处理学生表ID | 可为空，默认为null |

### 6.5 视频压缩包上传请求 (UploadVideoZipFileDTO)

```json
{
  "videoZipFileName": "video_collection.zip",
  "videoZipFile": "MultipartFile对象"
}
```

**验证规则**:
- `videoZipFileName`: 必填，不能为空
- `videoZipFile`: 必填，不能为空，最大2GB

### 6.6 根据Token查询姓名响应

```json
{
  "code": 200,
  "message": "success",
  "data": "张三"
}
```

**字段说明**:
- `code`: 响应状态码，200表示成功
- `message`: 响应消息，成功时为"success"
- `data`: 用户姓名字符串

## 7. 注意事项

1. **学号格式**: 学号必须为20-30开头的10位数字，例如：20240101001
2. **密码要求**: 密码长度必须在6-20字符之间，支持字母、数字、特殊字符
3. **姓名要求**: 姓名长度必须在2-20字符之间，支持中文、英文
4. **JWT Token**: 登录成功后返回的Token用于后续请求的身份验证，有效期7天
5. **Token验证**: 提供Token验证接口，可用于检查Token有效性，建议在应用启动时验证
6. **密码安全**: 所有密码使用BCrypt算法加密存储，确保数据安全
7. **数据验证**: 所有输入参数都会进行服务端验证，包括格式、长度、必填项等
8. **错误处理**: 所有接口都返回统一的错误格式，便于前端处理
9. **数据库约束**: 学号具有唯一性约束，不能重复注册
10. **响应格式**: 所有接口均使用统一的ApiResponse响应格式
11. **Content-Type**: 所有请求必须使用application/json格式
12. **查询接口**: 根据Token查询姓名接口无需认证，可直接调用
13. **Token接口**: Token验证接口无需认证，可直接调用
14. **异常处理**: 所有业务异常都会转换为统一的错误响应格式
15. **数据一致性**: 学号作为唯一标识符，在整个系统中保持一致
16. **Token管理**: 建议前端在Token失效时自动跳转到登录页面

## 8. 开发环境

- **Java版本**: 21
- **Spring Boot版本**: 3.5.5
- **数据库**: PostgreSQL 12+
- **ORM框架**: Spring Data JPA + Hibernate
- **安全框架**: Spring Security
- **JWT库**: jjwt 0.12.6
- **构建工具**: Maven 3.6+
- **开发工具**: Lombok

## 9. 部署说明

### 9.1 环境准备
1. 安装Java 21+
2. 安装PostgreSQL 12+
3. 安装Maven 3.6+

### 9.2 数据库配置
1. 创建数据库：`three-dimensional-reconstruction`
2. 配置数据库连接信息（application.yml）
3. 启动PostgreSQL服务

**数据库配置示例**:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/three-dimensional-reconstruction
    username: postgres
    password: your_password
    driver-class-name: org.postgresql.Driver
  jpa:
    hibernate:
      ddl-auto: update
  servlet:
    multipart:
      max-file-size: 2048MB # 最大文件大小为 2 GB
      max-request-size: 2048MB # 最大请求大小为 2 GB
```

### 9.3 应用部署
1. 克隆项目代码
2. 执行 `mvn clean install` 安装依赖
3. 执行 `mvn spring-boot:run` 启动应用
4. 或使用IDE直接运行主类
5. 默认端口: 8080

### 9.4 配置说明
```yaml
# application.yml
spring:
  application:
    name: Three-dimensionalReconstructionFullProcessDocumentIntelligentManagementSystemBackEnd
  datasource:
    url: jdbc:postgresql://localhost:5432/three-dimensional-reconstruction
    username: postgres
    password: your_password
    driver-class-name: org.postgresql.Driver
  jpa:
    hibernate:
      ddl-auto: update
  servlet:
    multipart:
      max-file-size: 2048MB # 最大文件大小为 2 GB
      max-request-size: 2048MB # 最大请求大小为 2 GB

# JWT 配置
jwt:
  secret: your-secret-key
  expiration: 604800 # 7 days

server:
  port: 8080

app:
  upload:
    path: uploads
    max-file-size: 2048MB # 最大文件大小为 2 GB
```

## 10. 测试建议

### 10.1 接口测试工具
- Postman
- Insomnia
- curl命令
- 前端应用

### 10.2 测试用例
1. **注册测试**: 使用有效和无效的学号格式
2. **登录测试**: 使用正确和错误的凭据
3. **根据Token查询姓名测试**: 使用有效、无效、过期的Token进行查询
4. **Token验证测试**: 使用有效、无效、过期的Token进行验证
5. **文件上传测试**: 测试视频压缩包上传功能
    - 正常文件上传测试
    - 空文件名测试
    - 空文件测试
    - 超大文件测试（超过2GB）
    - 无效Token上传测试
6. **参数验证测试**: 测试各种边界条件和错误输入
7. **Token测试**: 验证JWT Token的有效性和过期处理
8. **异常处理测试**: 验证各种异常情况的错误响应
9. **学号唯一性测试**: 验证学号不能重复注册
10. **密码加密测试**: 验证密码是否正确加密存储
11. **响应格式测试**: 验证所有接口返回统一的响应格式
12. **文件存储测试**: 验证文件是否正确保存到指定目录
13. **数据库记录测试**: 验证文件上传后是否正确记录到数据库

---

**文档版本**: v1.5  
**最后更新**: 2025-01-27  
**维护人员**: ZhengEnCi  
**技术栈**: Spring Boot 3.5.5 + Java 21 + PostgreSQL + JWT

## 更新日志

### v1.5 (2025-01-27)
- 新增文件管理接口文档，包含视频压缩包上传接口 (`POST /api/videoZipFile`)
- 完善技术栈信息，添加Jakarta Validation、Maven、Lombok等技术栈
- 新增VideoZipFile实体和UploadVideoZipFileDTO数据模型说明
- 更新部署配置说明，添加文件上传相关配置
- 完善测试用例，新增文件上传相关测试建议
- 优化接口文档结构，提升完整性和准确性

### v1.4 (2025-01-27)
- 修正根据学号查询姓名接口为根据Token查询姓名接口 (`GET /api/users/name/{token}`)
- 更新Token验证接口响应格式，修正data字段为空字符串
- 完善错误信息说明，明确区分"学号已存在"和"注册失败"错误类型
- 更新接口调用示例，确保与实际实现一致
- 修正数据模型说明，更新查询姓名响应格式
- 更新注意事项和测试用例，确保与实际接口实现匹配
- 优化接口文档结构，提升准确性和可读性

### v1.3 (2025-01-27)
- 新增Token验证接口文档 (`GET /api/users/verifyToken/{token}`)
- 完善错误信息说明，添加"学号已存在"和"token 无效或已过期"错误类型
- 新增Token验证接口调用示例
- 更新注意事项，添加Token验证和管理相关说明
- 完善测试用例，添加Token验证、学号唯一性、密码加密等测试
- 优化接口文档结构，提升可读性

### v1.2 (2025-01-27)
- 新增根据学号查询姓名接口文档
- 更新错误信息说明，添加新的错误类型
- 完善接口调用示例，添加查询姓名接口示例
- 更新数据模型说明，添加查询响应格式
- 完善注意事项，添加新接口相关说明
- 更新测试用例，添加查询接口测试

### v1.1 (2025-01-27)
- 初始版本，包含用户注册和登录接口文档
- 完善技术栈和开发环境说明
- 添加部署和配置说明