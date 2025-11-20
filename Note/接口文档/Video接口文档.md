# 视频相关接口文档

## 1. 概述

本文档描述了三维重建全流程文件智慧管理系统中视频相关的RESTful API接口规范。系统采用Spring Boot 3.5.5框架开发，提供视频文件管理功能。用户认证功能由统一认证平台提供，详情请参考[统一认证接口文档](./统一认证.md)。

### 1.1 技术栈
- **后端框架**: Spring Boot 3.5.5
- **Java版本**: Java 21
- **数据库**: PostgreSQL 12+
- **ORM框架**: Spring Data JPA + Hibernate
- **安全认证**: 统一认证平台
- **数据验证**: Spring Boot Validation + Jakarta Validation
- **API规范**: RESTful API
- **文档标准**: OpenAPI 3.0
- **构建工具**: Maven 3.6+
- **代码简化**: Lombok

### 1.2 基础信息
- **Base URL**: `http://localhost:8080/api`
- **Content-Type**: `application/json`
- **认证方式**: 统一认证平台JWT Token
- **数据库**: PostgreSQL (端口: 5432)
- **应用端口**: 8080

### 1.3 接口认证说明
- **上传接口**: 使用 `Authorization: Bearer {token}` Header
- **下载接口**: 使用 `token: Bearer {token}` Header
- **接收任务接口**: 使用 `token: Bearer {token}` Header
- **获取任务列表接口**: 使用 `token: Bearer {token}` Header
- **删除任务接口**: 使用 `token: Bearer {token}` Header
- **完成任务接口**: 使用 `Authorization: Bearer {token}` Header
- **公开接口**: 无需认证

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

## 3. 视频管理接口

### 3.1 视频压缩包上传

**接口描述**: 上传视频压缩包文件到系统

**请求信息**:
- **URL**: `POST /api/videoZipFile`
- **Headers**:
    - `Content-Type: multipart/form-data`
    - `Authorization: Bearer {token}` (必填，从统一认证平台获取)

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
- `文件上传失败` - 文件保存到服务器失败
- `文件大小超过限制` - 文件大小超过2GB限制
- `Token验证失败` - Token无效或统一认证平台服务异常

**注意事项**:
- 文件大小限制为2GB
- 文件会保存到服务器的`uploads/Videos`目录
- 上传成功后会在数据库中记录文件信息
- 需要有效的Token进行身份验证（Header: `Authorization: Bearer {token}`）
- 系统会自动通过Token获取用户数据库ID并关联到文件记录

### 3.2 获取所有视频压缩文件信息列表

**接口描述**: 获取所有视频压缩文件的信息列表，包括文件名、上传时间、上传学生姓名和处理学生姓名

**请求信息**:
- **URL**: `GET /api/videoZipFile/public/all`
- **Headers**:
    - `Content-Type: application/json`

**请求参数**: 无

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "zipFileName": "20251017-陈厚均无畏契约被鞭尸-163512_b4608ac3-ec73-4f6b-a326-3b9118bcadee.zip",
      "uploadTime": "2025-10-17T16:35:12",
      "studentName": "张三",
      "processStudentName": "李四"
    },
    {
      "zipFileName": "20251027-陈厚均无畏契约被鞭尸-195234_9183bc4b-fce2-48fe-9753-1f6519739526.zip",
      "uploadTime": "2025-10-27T19:52:34",
      "studentName": "王五",
      "processStudentName": null
    }
  ]
}
```

**响应字段说明**:
| 字段名 | 类型 | 说明 |
|--------|------|------|
| zipFileName | String | 压缩包文件名称 |
| uploadTime | String | 上传时间（ISO 8601格式） |
| studentName | String | 上传学生的姓名 |
| processStudentName | String | 处理学生的姓名（如果已有人接手处理，否则为 null） |

**错误响应**:
```json
{
  "code": 500,
  "message": "系统异常",
  "data": null
}
```

**注意事项**:
- 这是一个公开接口，无需Token验证，任何人都可以访问
- 返回的数据包含所有上传的视频压缩文件信息
- 学生姓名通过统一认证平台获取
- 如果学生信息获取失败，可能显示"未知学生"或返回异常
- 如果视频文件尚未有人接手处理，processStudentName 字段为 null

### 3.3 下载视频压缩文件

**接口描述**: 根据文件名下载视频压缩文件

**请求信息**:
- **URL**: `GET /api/videoZipFile/download`
- **Headers**:
    - `Content-Type: application/json`
    - `token: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| videoZipFileName | String | Query | 是 | 压缩包文件名 |

**响应说明**:
- 成功：返回文件流，浏览器自动下载
- 失败：返回错误响应

**响应头**:
- `Content-Type: application/octet-stream` - 二进制文件流
- `Content-Disposition: attachment; filename="文件名"` - 触发下载
- `Content-Length: 文件大小` - 文件字节数

**错误响应**:

文件不存在 (400):
```json
{
  "code": 400,
  "message": "该视频压缩包不存在",
  "data": null
}
```

物理文件不存在 (500):
```json
{
  "code": 500,
  "message": "系统异常,请联系管理员",
  "data": null
}
```

**注意事项**:
- 这是一个文件下载接口，返回的是文件流，不是JSON格式
- 需要有效的Token进行身份验证
- 支持中文文件名，会自动编码
- 文件必须存在于数据库中
- 文件必须在服务器的物理路径中存在

### 3.4 接收视频压缩文件任务

**接口描述**: 学生接收视频压缩文件处理任务

**请求信息**:
- **URL**: `POST /api/videoZipFile/accept-task`
- **Headers**:
    - `Content-Type: application/json`
    - `token: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| videoZipFileName | String | Query | 是 | 压缩包文件名 |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": "任务接收成功"
}
```

**错误响应**:

Token验证失败 (400):
```json
{
  "code": 400,
  "message": "Token验证失败",
  "data": null
}
```

文件不存在 (400):
```json
{
  "code": 400,
  "message": "该视频压缩包不存在",
  "data": null
}
```

任务已被接收 (400):
```json
{
  "code": 400,
  "message": "该视频压缩包已被其他学生接收",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能接收未分配的任务（processStudentTableId 为 null）
3. 接收成功后，该任务将被分配给当前学生
4. 每个任务只能被一个学生接收

**注意事项**:
- 需要有效的Token进行身份验证
- 确保任务状态为"未分配"（无处理学生）
- 接收成功后，数据库中会自动更新处理学生ID

### 3.5 获取学生的任务列表

**接口描述**: 获取当前学生已接收的所有视频压缩文件处理任务列表

**请求信息**:
- **URL**: `GET /api/videoZipFile/tasks`
- **Headers**:
    - `Content-Type: application/json`
    - `token: Bearer {token}` (必填)

**请求参数**: 无

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "fileName": "20251017-陈厚均无畏契约被鞭尸-163512_b4608ac3-ec73-4f6b-a326-3b9118bcadee.zip",
      "receiveTime": "2025-10-17T16:35:12",
      "taskStatus": false
    },
    {
      "id": 2,
      "fileName": "20251027-陈厚均无畏契约被鞭尸-195234_9183bc4b-fce2-48fe-9753-1f6519739526.zip",
      "receiveTime": "2025-10-27T19:52:34",
      "taskStatus": true
    }
  ]
}
```

**响应字段说明**:
| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 任务唯一标识符 |
| fileName | String | 接收的任务文件名称 |
| receiveTime | String | 接收任务的时间（ISO 8601格式） |
| taskStatus | Boolean | 任务状态，false 表示未完成，true 表示已完成 |

**错误响应**:

Token验证失败 (400):
```json
{
  "code": 400,
  "message": "Token验证失败",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 返回该学生接收的所有任务列表
3. 包含已完成和未完成的任务
4. 任务信息包括任务ID、文件名、接收时间和任务状态

**注意事项**:
- 需要有效的Token进行身份验证
- 返回的任务列表是该学生独有的任务
- 任务状态包括已完成（true）和未完成（false）两种状态
- 如果没有任务，将返回空数组

### 3.6 删除任务

**接口描述**: 删除学生已接收的视频压缩文件处理任务

**请求信息**:
- **URL**: `DELETE /api/videoZipFile/tasks`
- **Headers**:
    - `Content-Type: application/json`
    - `token: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| taskId | Long | Query | 是 | 任务唯一标识符 |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": "任务删除成功"
}
```

**错误响应**:

Token验证失败 (400):
```json
{
  "code": 400,
  "message": "统一认证平台服务异常: Token验证失败",
  "data": null
}
```

任务不存在 (400):
```json
{
  "code": 400,
  "message": "该任务不存在",
  "data": null
}
```

权限不足 (400):
```json
{
  "code": 400,
  "message": "您没有权限删除其他学生任务",
  "data": null
}
```

任务已完成 (400):
```json
{
  "code": 400,
  "message": "该任务已完成, 不能删除",
  "data": null
}
```

视频压缩包不存在 (400):
```json
{
  "code": 400,
  "message": "该视频压缩包不存在",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能删除属于自己的任务
3. 不能删除已完成的任务
4. 删除任务后，视频文件会被释放（processStudentTableId设为null）
5. 任务会从数据库中删除
6. 不能删除其他学生的任务

**注意事项**:
- 需要有效的Token进行身份验证
- 只能删除自己接收的任务
- 删除任务后，相关视频文件会被标记为未分配状态
- 删除操作不可逆，请谨慎操作

### 3.7 完成任务

**接口描述**: 学生完成任务，上传视频帧压缩包

**请求信息**:
- **URL**: `POST /api/videoZipFile/complete-task`
- **Headers**:
    - `Content-Type: multipart/form-data`
    - `Authorization: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| taskId | Long | Form | 是 | 任务唯一标识符 |
| framesZipFile | MultipartFile | Form | 是 | 视频帧压缩包文件 |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": "任务完成成功"
}
```

**错误响应**:

Token验证失败 (400):
```json
{
  "code": 400,
  "message": "Token验证失败",
  "data": null
}
```

任务不存在 (400):
```json
{
  "code": 400,
  "message": "该任务不存在",
  "data": null
}
```

权限不足 (400):
```json
{
  "code": 400,
  "message": "您没有权限完成其他学生任务",
  "data": null
}
```

任务已完成 (400):
```json
{
  "code": 400,
  "message": "该任务已完成, 请勿重复提交",
  "data": null
}
```

视频压缩包不存在 (400):
```json
{
  "code": 400,
  "message": "该视频帧对应的视频压缩包不存在",
  "data": null
}
```

文件上传失败 (500):
```json
{
  "code": 500,
  "message": "任务完成失败",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能完成属于自己的任务
3. 任务必须处于未完成状态（taskStatus为false）
4. 不能重复提交已完成的任务
5. 上传的视频帧压缩包会保存到`uploads/Frames`目录
6. 视频帧压缩包文件名基于原视频压缩包文件名（去除扩展名）+ 新文件扩展名
7. 完成任务后，任务状态会自动更新为已完成（taskStatus为true）
8. 系统会创建FramesZipFileEntity记录，关联到对应的视频压缩包

**注意事项**:
- 需要有效的Token进行身份验证
- 只能完成自己接收的任务
- 任务必须处于未完成状态
- 上传的文件必须是压缩包格式（zip、rar、7z、gz、tar、bz2）
- 文件大小限制为2GB
- 文件会保存到服务器的`uploads/Frames`目录
- 完成任务后，任务状态会永久更新为已完成，无法撤销
- 视频帧压缩包文件名会自动生成，基于原视频压缩包文件名

## 4. 统一错误码说明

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
| 视频压缩包名字不能为空 | 视频压缩包名称为空 | 填写视频压缩包名称 |
| 视频压缩包文件不能为空 | 视频压缩包文件为空 | 上传视频压缩包文件 |
| 文件上传失败 | 文件保存到服务器失败 | 检查网络连接或联系管理员 |
| 文件大小超过限制 | 文件大小超过2GB限制 | 上传小于2GB的文件 |
| Token验证失败 | Token无效或统一认证平台服务异常 | 重新登录获取有效Token或联系管理员 |
| 该视频压缩包不存在 | 文件不存在于数据库中 | 检查文件名是否正确 |
| 该视频压缩包已被其他学生接收 | 视频压缩包已被其他学生接收 | 选择其他未分配的任务 |
| 该任务不存在 | 任务不存在于数据库中 | 检查任务ID是否正确 |
| 您没有权限删除其他学生任务 | 尝试删除其他学生的任务 | 只能删除自己的任务 |
| 该任务已完成, 不能删除 | 尝试删除已完成的任务 | 只能删除未完成的任务 |
| 您没有权限完成其他学生任务 | 尝试完成其他学生的任务 | 只能完成自己的任务 |
| 该任务已完成, 请勿重复提交 | 任务已完成，不能重复提交 | 检查任务状态，已完成的任务不能再次提交 |
| 该视频帧对应的视频压缩包不存在 | 关联的视频压缩包不存在 | 检查任务关联的视频压缩包是否正确 |
| 任务完成失败 | 文件上传或保存失败 | 检查网络连接、文件格式或联系管理员 |
| 系统异常,请联系管理员 | 服务器内部错误 | 联系管理员或稍后重试 |

## 5. 接口调用示例

### 5.1 视频压缩包上传示例

```javascript
// 创建FormData对象
const formData = new FormData();
formData.append('videoZipFileName', 'video_collection.zip');
formData.append('videoZipFile', fileInput.files[0]); // fileInput是文件输入元素

const token = localStorage.getItem('token');
const uploadResponse = await fetch('/api/videoZipFile', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  // 注意：不要设置Content-Type，让浏览器自动设置multipart/form-data
  body: formData
});

const uploadResult = await uploadResponse.json();
if (uploadResult.code === 200) {
  console.log('上传成功:', uploadResult.data);
} else {
  console.error('上传失败:', uploadResult.message);
}
```

### 5.2 获取所有视频压缩文件信息列表示例

```javascript
// 获取所有视频压缩文件信息列表
const listResponse = await fetch('/api/videoZipFile/public/all', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
});

const listResult = await listResponse.json();
if (listResult.code === 200) {
  const videoZipFiles = listResult.data;
  console.log('视频压缩文件列表:', videoZipFiles);
  
  // 遍历列表
  videoZipFiles.forEach(file => {
    console.log('文件名:', file.zipFileName);
    console.log('上传时间:', file.uploadTime);
    console.log('上传学生:', file.studentName);
    console.log('处理学生:', file.processStudentName || '未处理');
  });
} else {
  console.error('获取列表失败:', listResult.message);
}
```

### 5.3 下载视频压缩文件示例

```javascript
// 下载视频压缩文件
const downloadFile = async (fileName, token) => {
  try {
    const response = await fetch(`/api/videoZipFile/download?videoZipFileName=${encodeURIComponent(fileName)}`, {
      method: 'GET',
      headers: {
        'token': `Bearer ${token}`
      }
    });

    if (response.ok) {
      // 获取文件流
      const blob = await response.blob();
      
      // 创建下载链接
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      
      // 触发下载
      a.click();
      
      // 清理
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      console.log('下载成功:', fileName);
    } else {
      console.error('下载失败，状态码:', response.status);
    }
  } catch (error) {
    console.error('下载错误:', error);
  }
};

// 使用示例
downloadFile('20251017-test.zip', 'your-token-here');
```

**使用说明**:
- 使用 `encodeURIComponent` 对文件名进行编码，支持特殊字符和中文
- 从响应中获取 `blob` 对象
- 创建临时下载链接并触发下载
- 下载后记得清理临时对象

### 5.4 接收视频压缩文件任务示例

```javascript
// 接收视频压缩文件任务
const acceptTask = async (fileName, token) => {
  try {
    const response = await fetch(`/api/videoZipFile/accept-task?videoZipFileName=${encodeURIComponent(fileName)}`, {
      method: 'POST',
      headers: {
        'token': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    
    if (result.code === 200) {
      console.log('任务接收成功:', result.data);
      return true;
    } else {
      console.error('任务接收失败:', result.message);
      return false;
    }
  } catch (error) {
    console.error('接收任务错误:', error);
    return false;
  }
};

// 使用示例
const fileName = '20251017-test.zip';
const token = localStorage.getItem('token');
acceptTask(fileName, token).then(success => {
  if (success) {
    alert('任务接收成功');
  } else {
    alert('任务接收失败');
  }
});
```

**使用说明**:
- 需要先获取有效的Token
- 使用 `encodeURIComponent` 对文件名进行编码
- 成功后任务将被分配给当前学生
- 可以通过任务列表接口查看任务是否被成功接收

### 5.5 获取学生的任务列表示例

```javascript
// 获取当前学生的任务列表
const getTaskList = async (token) => {
  try {
    const response = await fetch('/api/videoZipFile/tasks', {
      method: 'GET',
      headers: {
        'token': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    
    if (result.code === 200) {
      const tasks = result.data;
      console.log('任务列表:', tasks);
      
      // 遍历任务
      tasks.forEach(task => {
        console.log('任务ID:', task.id);
        console.log('文件名:', task.fileName);
        console.log('接收时间:', task.receiveTime);
        console.log('任务状态:', task.taskStatus ? '已完成' : '未完成');
      });
      
      return tasks;
    } else {
      console.error('获取任务列表失败:', result.message);
      return [];
    }
  } catch (error) {
    console.error('获取任务列表错误:', error);
    return [];
  }
};

// 使用示例
const token = localStorage.getItem('token');
getTaskList(token).then(tasks => {
  if (tasks.length > 0) {
    console.log(`共有 ${tasks.length} 个任务`);
    const completedTasks = tasks.filter(task => task.taskStatus);
    const pendingTasks = tasks.filter(task => !task.taskStatus);
    console.log(`已完成: ${completedTasks.length} 个`);
    console.log(`未完成: ${pendingTasks.length} 个`);
  } else {
    console.log('暂无任务');
  }
});
```

**使用说明**:
- 需要先获取有效的Token
- 返回的数据是该学生接手的全部任务
- 可以根据 `taskStatus` 字段筛选已完成或未完成的任务
- 任务ID可用于后续的操作（如更新任务状态）
- 接收时间是任务被接收的时间，而不是上传时间

### 5.6 删除任务示例

```javascript
// 删除任务
const deleteTask = async (taskId, token) => {
  try {
    const response = await fetch(`/api/videoZipFile/tasks?taskId=${taskId}`, {
      method: 'DELETE',
      headers: {
        'token': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    
    if (result.code === 200) {
      console.log('任务删除成功:', result.data);
      return true;
    } else {
      console.error('任务删除失败:', result.message);
      return false;
    }
  } catch (error) {
    console.error('删除任务错误:', error);
    return false;
  }
};

// 使用示例
const handleDeleteTask = async (taskId) => {
  if (!confirm('确定要删除这个任务吗？删除操作不可逆！')) {
    return;
  }
  
  const token = localStorage.getItem('token');
  const success = await deleteTask(taskId, token);
  
  if (success) {
    alert('任务删除成功');
    // 刷新任务列表
    location.reload();
  } else {
    alert('任务删除失败，请稍后重试');
  }
};

// 在任务卡片中添加删除按钮
const TaskCard = ({ task }) => (
  <div className="task-card">
    <h3>{task.fileName}</h3>
    <p>接收时间: {new Date(task.receiveTime).toLocaleString()}</p>
    <p>状态: {task.taskStatus ? '已完成' : '未完成'}</p>
    <button onClick={() => handleDeleteTask(task.id)}>删除任务</button>
  </div>
);
```

**使用说明**:
- 需要先获取有效的Token
- 只能删除属于自己的任务
- 删除操作不可逆，建议添加确认对话框
- 删除成功后可刷新任务列表
- 任务ID通常从任务列表中获取

### 5.7 完成任务示例

```javascript
// 完成任务，上传视频帧压缩包
const completeTask = async (taskId, framesZipFile, token) => {
  try {
    // 创建FormData对象
    const formData = new FormData();
    formData.append('taskId', taskId);
    formData.append('framesZipFile', framesZipFile); // framesZipFile是文件对象

    const response = await fetch('/api/videoZipFile/complete-task', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
        // 注意：不要设置Content-Type，让浏览器自动设置multipart/form-data
      },
      body: formData
    });

    const result = await response.json();
    
    if (result.code === 200) {
      console.log('任务完成成功:', result.data);
      return true;
    } else {
      console.error('任务完成失败:', result.message);
      return false;
    }
  } catch (error) {
    console.error('完成任务错误:', error);
    return false;
  }
};

// 使用示例
const handleCompleteTask = async (taskId) => {
  // 获取文件输入元素
  const fileInput = document.getElementById('framesZipFileInput');
  
  if (!fileInput.files || fileInput.files.length === 0) {
    alert('请选择视频帧压缩包文件');
    return;
  }

  const framesZipFile = fileInput.files[0];
  const token = localStorage.getItem('token');
  
  if (!confirm('确定要完成这个任务吗？完成后任务状态将无法撤销！')) {
    return;
  }
  
  const success = await completeTask(taskId, framesZipFile, token);
  
  if (success) {
    alert('任务完成成功');
    // 刷新任务列表
    location.reload();
  } else {
    alert('任务完成失败，请检查文件格式或稍后重试');
  }
};

// 在任务卡片中添加完成按钮
const TaskCard = ({ task }) => (
  <div className="task-card">
    <h3>{task.fileName}</h3>
    <p>接收时间: {new Date(task.receiveTime).toLocaleString()}</p>
    <p>状态: {task.taskStatus ? '已完成' : '未完成'}</p>
    {!task.taskStatus && (
      <div>
        <input 
          type="file" 
          id={`framesZipFileInput-${task.id}`} 
          accept=".zip,.rar,.7z,.gz,.tar,.bz2"
        />
        <button onClick={() => handleCompleteTask(task.id)}>完成任务</button>
      </div>
    )}
  </div>
);
```

**使用说明**:
- 需要先获取有效的Token
- 只能完成属于自己的任务
- 任务必须处于未完成状态
- 上传的文件必须是压缩包格式
- 使用FormData上传文件，不要手动设置Content-Type
- 完成任务后，任务状态会永久更新为已完成
- 建议添加确认对话框，因为操作不可逆
- 完成任务后可刷新任务列表查看更新后的状态

## 6. 数据模型

### 6.1 视频压缩包实体 (VideoZipFile)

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

### 6.2 视频压缩包上传请求 (UploadVideoZipFileDTO)

```json
{
  "videoZipFileName": "video_collection.zip",
  "videoZipFile": "MultipartFile对象"
}
```

**验证规则**:
- `videoZipFileName`: 必填，不能为空
- `videoZipFile`: 必填，不能为空，最大2GB

### 6.3 视频压缩包信息视图对象 (VideoZipFileInfoVO)

```json
{
  "zipFileName": "20251017-陈厚均无畏契约被鞭尸-163512_b4608ac3-ec73-4f6b-a326-3b9118bcadee.zip",
  "uploadTime": "2025-10-17T16:35:12",
  "studentName": "张三",
  "processStudentName": "李四"
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| zipFileName | String | 压缩包文件名称 | 从数据库获取 |
| uploadTime | String | 上传时间（ISO 8601格式） | 自动生成 |
| studentName | String | 上传学生的姓名 | 通过统一认证平台获取 |
| processStudentName | String | 处理学生的姓名 | 可为空，如果已有人接手处理则显示学生姓名，否则为 null |

**使用场景**:
- 用于返回所有视频压缩文件信息列表接口
- 展示视频文件的完整信息，包括上传者和处理者信息

### 6.4 任务信息视图对象 (TaskInfoVO)

```json
{
  "id": 1,
  "fileName": "20251017-陈厚均无畏契约被鞭尸-163512_b4608ac3-ec73-4f6b-a326-3b9118bcadee.zip",
  "receiveTime": "2025-10-17T16:35:12",
  "taskStatus": false
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | Long | 任务唯一标识符 | 主键ID |
| fileName | String | 接收的任务文件名称 | 从数据库获取 |
| receiveTime | String | 接收任务的时间（ISO 8601格式） | 自动生成 |
| taskStatus | Boolean | 任务状态 | false 表示未完成，true 表示已完成 |

**使用场景**:
- 用于返回学生任务列表接口
- 展示学生接收的任务信息，包括任务状态
- 允许学生查看自己所有的任务（已完成和未完成）

### 6.5 完成任务请求 (CompleteTaskDTO)

```json
{
  "taskId": 1,
  "framesZipFile": "MultipartFile对象"
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| taskId | Long | 任务唯一标识符 | NOT NULL |
| framesZipFile | MultipartFile | 视频帧压缩包文件 | NOT NULL |

**验证规则**:
- `taskId`: 必填，不能为空
- `framesZipFile`: 必填，不能为空，必须是压缩包格式（zip、rar、7z、gz、tar、bz2），最大2GB

**使用场景**:
- 用于完成任务接口
- 学生上传视频帧压缩包完成处理任务
- 文件会保存到`uploads/Frames`目录

## 7. 注意事项

1. **统一认证**: 用户认证功能由统一认证平台提供，详情请参考[统一认证接口文档](./统一认证.md)
2. **文件大小**: 文件上传大小限制为2GB
3. **文件存储**: 上传的文件会保存到服务器的uploads/Videos目录
4. **数据库记录**: 上传成功后在数据库中记录文件信息
5. **数据验证**: 所有输入参数都会进行服务端验证，包括格式、长度、必填项等
6. **错误处理**: 所有接口都返回统一的错误格式，便于前端处理
7. **响应格式**: 所有接口均使用统一的ApiResponse响应格式
8. **异常处理**: 所有业务异常都会转换为统一的错误响应格式
9. **公开接口**: `GET /api/videoZipFile/public/all` 是一个公开接口，无需Token验证即可访问
10. **学生信息**: 学生姓名通过统一认证平台获取，如果获取失败可能显示"未知学生"或返回异常
11. **处理状态**: 视频文件如果尚未有人接手处理，processStudentName 字段为 null
12. **文件下载**: `GET /api/videoZipFile/download` 返回文件流而非JSON，支持中文文件名
13. **下载权限**: 文件下载接口的Token验证为可选，如需更严格的权限控制可在服务端添加
14. **任务接收**: `POST /api/videoZipFile/accept-task` 用于学生接收视频压缩文件处理任务
15. **任务分配**: 每个任务只能被一个学生接收，且学生不能接收自己上传的任务
16. **任务列表**: `GET /api/videoZipFile/tasks` 用于获取当前学生已接收的所有任务
17. **任务删除**: `DELETE /api/videoZipFile/tasks` 用于删除当前学生接收的任务
18. **任务状态**: 任务状态分为已完成（true）和未完成（false）两种状态
19. **任务信息**: 任务信息包括任务ID、文件名、接收时间和任务状态
20. **删除权限**: 只能删除属于自己的任务，删除操作不可逆
21. **删除影响**: 删除任务后，相关视频文件会被释放，可供其他学生接手
22. **任务完成**: `POST /api/videoZipFile/complete-task` 用于学生完成任务，上传视频帧压缩包
23. **完成权限**: 只能完成属于自己的任务，且任务必须处于未完成状态
24. **完成状态**: 完成任务后，任务状态会永久更新为已完成，无法撤销
25. **文件命名**: 视频帧压缩包文件名基于原视频压缩包文件名（去除扩展名）+ 新文件扩展名
26. **文件存储**: 视频帧压缩包会保存到`uploads/Frames`目录
27. **完成限制**: 不能重复提交已完成的任务

## 8. 开发环境

- **Java版本**: 21
- **Spring Boot版本**: 3.5.5
- **数据库**: PostgreSQL 12+
- **ORM框架**: Spring Data JPA + Hibernate
- **安全框架**: 统一认证平台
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
1. **文件上传测试**: 测试视频压缩包上传功能
    - 正常文件上传测试
    - 空文件名测试
    - 空文件测试
    - 超大文件测试（超过2GB）
2. **获取文件信息列表测试**: 测试获取所有视频压缩文件信息列表功能
    - 正常获取列表测试
    - 无数据时返回空列表测试
    - 学生信息获取失败处理测试
    - 有处理学生和无处理学生的场景测试
3. **文件下载测试**: 测试视频压缩文件下载功能
    - 正常文件下载测试
    - 文件不存在的场景测试
    - 物理文件不存在的场景测试
    - 中文文件名的下载测试
    - Token验证测试
4. **任务接收测试**: 测试接收视频压缩文件任务功能
    - 正常接收任务测试
    - Token验证失败测试
    - 任务已被接收的测试
    - 接收自己上传任务的测试
    - 任务接收后的状态更新测试
5. **任务列表测试**: 测试获取学生任务列表功能
    - 正常获取任务列表测试
    - 有任务和无任务的场景测试
    - Token验证失败测试
    - 任务状态筛选测试
    - 已完成和未完成任务展示测试
6. **任务删除测试**: 测试删除任务功能
    - 正常删除任务测试
    - Token验证失败测试
    - 任务不存在的场景测试
    - 删除其他学生任务的权限测试
    - 删除后视频文件释放测试
    - 删除操作不可逆性测试
7. **任务完成测试**: 测试完成任务功能
    - 正常完成任务测试
    - Token验证失败测试
    - 任务不存在的场景测试
    - 完成其他学生任务的权限测试
    - 已完成任务重复提交测试
    - 视频压缩包不存在测试
    - 文件上传失败测试
    - 文件格式验证测试
    - 文件大小限制测试
    - 任务状态更新测试
    - 文件命名规则测试
    - 完成操作不可逆性测试
8. **参数验证测试**: 测试各种边界条件和错误输入
9. **响应格式测试**: 验证所有接口返回统一的响应格式
10. **文件存储测试**: 验证文件是否正确保存到指定目录
11. **数据库记录测试**: 验证文件上传后是否正确记录到数据库
12. **公开接口测试**: 验证公开接口无需Token即可访问
13. **异常处理测试**: 验证各种异常情况的错误响应

---

**文档版本**: v2.6  
**最后更新**: 2025-10-29  
**维护人员**: ZhengEnCi  
**技术栈**: Spring Boot 3.5.5 + Java 21 + PostgreSQL

