# Frames相关接口文档

## 1. 概述

本文档描述了三维重建全流程文件智慧管理系统中Frames（视频帧）相关的RESTful API接口规范。系统采用Spring Boot 3.5.5框架开发，提供视频帧文件管理功能。用户认证功能由统一认证平台提供，详情请参考[统一认证接口文档](./统一认证.md)。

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
- **认证方式**: 统一认证平台JWT Token（部分接口需要）
- **数据库**: PostgreSQL (端口: 5432)
- **应用端口**: 8080

关于开发环境和部署说明，请参考[视频相关接口文档](./video.md)中的开发环境和部署说明章节。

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

## 3. Frames管理接口

### 3.1 通过ID获取帧压缩文件信息

**接口描述**: 根据帧压缩文件ID获取对应的帧压缩文件详细信息

**请求信息**:
- **URL**: `GET /api/framesZipFile/{id}`
- **Headers**:
    - `Content-Type: application/json`

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| id | Long | Path | 是 | 帧压缩文件ID |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "studentName": "张三",
    "zipFileName": "20251017-TuLou-abc123.zip",
    "uploadTime": "2025-10-17T16:35:12",
    "processStudentName": "李四"
  }
}
```

**响应字段说明**:
| 字段名 | 类型 | 说明 |
|--------|------|------|
| code | Integer | 响应状态码，200表示成功 |
| message | String | 响应消息 |
| data | Object | 响应数据，包含帧压缩文件信息 |
| data.studentName | String | 上传视频帧结果集的学生姓名 |
| data.zipFileName | String | 压缩包文件名 |
| data.uploadTime | String | 上传时间（ISO 8601格式） |
| data.processStudentName | String | 处理该压缩包的学生姓名（如果已有人接手处理，否则为 null） |

**错误响应**:

ID不存在 (400):
```json
{
  "code": 400,
  "message": "该 Id 对应的抽帧结果集不存在",
  "data": null
}
```

**业务规则**:
1. 通过帧压缩文件的唯一ID查询文件信息
2. 返回文件的完整信息，包括上传学生姓名和处理学生姓名
3. 如果ID不存在，返回错误信息

**注意事项**:
- 这是一个公开接口，无需Token验证
- ID必须是有效的数字
- 如果ID对应的记录不存在，会返回错误信息
- 学生姓名通过统一认证平台获取，如果获取失败可能显示"未知学生"或返回异常

### 3.2 接收帧压缩文件任务

**接口描述**: 学生接收帧压缩文件处理任务

**请求信息**:
- **URL**: `GET /api/framesZipFile/receiveTask/{id}`
- **Headers**:
    - `Content-Type: application/json`
    - `Authorization: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| id | Long | Path | 是 | 帧压缩文件ID |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": null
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

ID不存在 (400):
```json
{
  "code": 400,
  "message": "该 Id 对应的抽帧结果集不存在",
  "data": null
}
```

任务已被接收 (400):
```json
{
  "code": 400,
  "message": "该抽帧结果集任务已经被接收",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能接收未分配的任务（processStudentTableId 为 null）
3. 接收成功后，该任务将被分配给当前学生
4. 每个任务只能被一个学生接收
5. 接收成功后，系统会创建FramesTaskEntity任务记录

**注意事项**:
- 需要有效的Token进行身份验证（Header: `Authorization: Bearer {token}`）
- 确保任务状态为"未分配"（无处理学生）
- 接收成功后，数据库中会自动更新处理学生ID并创建任务记录
- ID必须是有效的数字，且对应的记录存在于数据库中

### 3.3 获取已接收任务列表

**接口描述**: 获取当前学生已接收的所有帧压缩文件处理任务列表

**请求信息**:
- **URL**: `GET /api/framesZipFile/receivedTasks`
- **Headers**:
    - `Content-Type: application/json`
    - `Authorization: Bearer {token}` (必填)

**请求参数**: 无

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "framesZipFileName": "20251017-TuLou-abc123.zip",
      "taskStatus": false,
      "receiveTime": "2025-10-17T16:35:12"
    },
    {
      "id": 2,
      "framesZipFileName": "20251027-TuLou-def456.zip",
      "taskStatus": true,
      "receiveTime": "2025-10-27T19:52:34"
    }
  ]
}
```

**响应字段说明**:
| 字段名 | 类型 | 说明 |
|--------|------|------|
| code | Integer | 响应状态码，200表示成功 |
| message | String | 响应消息 |
| data | Array | 响应数据，包含已接收任务列表 |
| data[].id | Long | 任务唯一标识符 |
| data[].framesZipFileName | String | 帧压缩包文件名 |
| data[].taskStatus | Boolean | 任务状态，false 表示未完成，true 表示已完成 |
| data[].receiveTime | String | 接收任务的时间（ISO 8601格式） |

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
2. 返回该学生接收的所有帧压缩文件处理任务列表
3. 包含已完成和未完成的任务
4. 任务信息包括任务ID、帧压缩包文件名、接收时间和任务状态
5. 如果没有任务，将返回空数组

**注意事项**:
- 需要有效的Token进行身份验证（Header: `Authorization: Bearer {token}`）
- 返回的任务列表是该学生独有的任务
- 任务状态包括已完成（true）和未完成（false）两种状态
- 如果没有任务，将返回空数组

### 3.4 下载帧压缩文件

**接口描述**: 学生根据任务 ID 下载自己已接收并完成的帧压缩文件

**请求信息**:
- **URL**: `GET /api/framesZipFile/download/{id}`
- **Headers**:
    - `Content-Type: application/json`
    - `Authorization: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| id | Long | Path | 是 | 帧任务 ID（即已接收任务的唯一标识符） |

**响应说明**:
- 成功：返回文件流，浏览器自动下载对应的帧压缩文件
- 失败：返回统一错误响应 JSON

**错误响应**:

任务不存在 (400):
```json
{
  "code": 400,
  "message": "该 Id 对应的抽帧任务不存在",
  "data": null
}
```

任务不属于当前学生 (400):
```json
{
  "code": 400,
  "message": "该任务不属于该学生",
  "data": null
}
```

抽帧结果集不存在 (400):
```json
{
  "code": 400,
  "message": "该任务对应的抽帧结果集不存在",
  "data": null
}
```

物理文件不存在 (500):
```json
{
  "code": 500,
  "message": "物理文件不存在",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能下载属于自己的任务（任务中的 studentTableId 必须与当前用户一致）
3. 任务必须已存在并且对应的帧压缩文件存在于数据库与文件系统中
4. 下载的文件为学生完成任务后上传的帧压缩包
5. 当物理文件缺失时会返回系统异常，需要联系管理员处理

**注意事项**:
- 需要有效的Token进行身份验证（Header: `Authorization: Bearer {token}`）
- 仅限下载自己接收并完成的任务，不能下载其他学生的任务
- 接口返回的是文件流（`application/octet-stream`），前端需按二进制处理
- 文件名会自动根据帧任务对应的文件名返回，建议前端处理好中文或特殊字符
- 如果任务或文件不存在，将返回对应的错误信息

### 3.5 删除帧任务

**接口描述**: 学生删除自己已接收的帧任务，释放对应帧压缩文件（仅限未完成任务）

**请求信息**:
- **URL**: `DELETE /api/framesZipFile/tasks/{id}`
- **Headers**:
    - `Content-Type: application/json`
    - `Authorization: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| id | Long | Path | 是 | 帧任务 ID（已接收任务的唯一标识符） |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": null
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
  "message": "该 Id 对应的抽帧任务不存在",
  "data": null
}
```

任务不属于当前学生 (400):
```json
{
  "code": 400,
  "message": "该任务不属于该学生",
  "data": null
}
```

抽帧结果集不存在 (400):
```json
{
  "code": 400,
  "message": "该任务对应的抽帧结果集不存在",
  "data": null
}
```

任务已完成 (400):
```json
{
  "code": 400,
  "message": "该任务已完成，不能删除",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能删除属于自己的帧任务
3. 仅允许删除未完成的任务（taskStatus 为 false）
4. 删除成功后会解除帧压缩文件与学生的绑定（processStudentTableId 置为 null）
5. 被删除的任务记录会从数据库中移除

**注意事项**:
- 需要有效的Token进行身份验证
- 删除操作不可恢复，请谨慎执行
- 删除后帧压缩文件会重新进入可被其他学生接收的状态
- 如果任务已完成或不属于当前学生，将返回对应的错误信息

### 3.6 完成任务

**接口描述**: 学生完成任务并上传模型文件压缩包，系统会自动保存模型文件并更新任务状态为已完成

**请求信息**:
- **URL**: `POST /api/framesZipFile/completeTask`
- **Headers**:
    - `Content-Type: multipart/form-data`
    - `Authorization: Bearer {token}` (必填)

**请求参数**:

| 参数名 | 类型 | 位置 | 必填 | 说明 |
|--------|------|------|------|------|
| taskId | Long | Body | 是 | 帧任务 ID（已接收任务的唯一标识符） |
| file | MultipartFile | Body | 是 | 上传的模型文件压缩包 |

**响应示例**:

成功响应 (200):
```json
{
  "code": 200,
  "message": "success",
  "data": null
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
  "message": "该任务 Id 对应的抽帧任务不存在",
  "data": null
}
```

任务不属于当前学生 (400):
```json
{
  "code": 400,
  "message": "该任务不属于该学生",
  "data": null
}
```

任务已完成 (400):
```json
{
  "code": 400,
  "message": "该任务已完成，无法再次完成",
  "data": null
}
```

抽帧结果集不存在 (400):
```json
{
  "code": 400,
  "message": "该任务对应的抽帧结果集不存在",
  "data": null
}
```

视频压缩包不存在 (400):
```json
{
  "code": 400,
  "message": "该任务对应的抽帧结果集所对应的视频压缩包不存在",
  "data": null
}
```

文件上传失败 (500):
```json
{
  "code": 500,
  "message": "上传模型文件失败",
  "data": null
}
```

**业务规则**:
1. 学生必须先通过Token验证身份
2. 只能完成属于自己的帧任务（任务中的 studentTableId 必须与当前用户一致）
3. 只能完成未完成的任务（taskStatus 为 false）
4. 上传的模型文件压缩包会自动保存到服务器的 `uploads/Models` 目录
5. 模型文件压缩包的文件名会自动生成，与对应的视频压缩包文件名一致（除扩展名外）
6. 完成任务后，系统会自动创建 ModelZipFileEntity 记录并更新任务状态为已完成（taskStatus 为 true）
7. 模型文件与对应的视频压缩包通过 videoZipFileTableId 关联

**注意事项**:
- 需要有效的Token进行身份验证（Header: `Authorization: Bearer {token}`）
- 请求必须使用 `multipart/form-data` 格式（文件上传）
- 只能完成属于当前学生且未完成的任务
- 上传的文件为模型文件压缩包，可以是任意格式的压缩文件（如 .zip, .rar, .7z 等）
- 文件命名规则：系统会根据对应的视频压缩包文件名自动生成，保持文件名前缀一致，仅扩展名可能不同
- 文件保存在服务器的 `uploads/Models` 目录
- 完成任务后，任务状态会自动更新为已完成，无法再次完成
- 如果任务已完成或不属于当前学生，将返回对应的错误信息
- 文件上传失败时会返回系统异常，需要检查文件大小、格式或服务器存储空间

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
| 该 Id 对应的抽帧结果集不存在 | 指定的ID在数据库中不存在 | 检查ID是否正确，确保ID对应的记录存在 |
| Token验证失败 | Token无效或统一认证平台服务异常 | 重新登录获取有效Token或联系管理员 |
| 该抽帧结果集任务已经被接收 | 该任务已被其他学生接收 | 选择其他未分配的任务 |
| 该任务 Id 对应的抽帧任务不存在 | 指定的任务ID在数据库中不存在 | 检查任务ID是否正确，确保任务记录存在 |
| 该任务已完成，无法再次完成 | 任务已完成，不能重复提交 | 检查任务状态，已完成的任务无法再次完成 |
| 该任务对应的抽帧结果集所对应的视频压缩包不存在 | 关联的视频压缩包记录不存在 | 检查数据完整性，联系管理员修复数据 |
| 上传模型文件失败 | 文件上传过程中发生错误 | 检查文件大小、格式、服务器存储空间或网络连接 |

## 5. 接口调用示例

### 5.1 通过ID获取帧压缩文件信息示例

```javascript
// 通过ID获取帧压缩文件信息
const getFramesZipFileInfo = async (id) => {
  try {
    const response = await fetch(`/api/framesZipFile/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    
    if (result.code === 200) {
      const framesZipFileInfo = result.data;
      console.log('帧压缩文件信息:', framesZipFileInfo);
      
      console.log('文件名:', framesZipFileInfo.zipFileName);
      console.log('上传时间:', framesZipFileInfo.uploadTime);
      console.log('上传学生姓名:', framesZipFileInfo.studentName);
      console.log('处理学生姓名:', framesZipFileInfo.processStudentName || '未处理');
      
      return framesZipFileInfo;
    } else {
      console.error('获取失败:', result.message);
      return null;
    }
  } catch (error) {
    console.error('获取帧压缩文件信息错误:', error);
    return null;
  }
};

// 使用示例
const framesZipFileId = 1;
getFramesZipFileInfo(framesZipFileId).then(info => {
  if (info) {
    console.log('成功获取帧压缩文件信息');
  } else {
    console.log('获取帧压缩文件信息失败');
  }
});
```

**使用说明**:
- 这是一个公开接口，无需Token验证
- 直接通过URL路径传递ID参数
- 响应使用ApiResponse格式包装，数据在data字段中
- 返回的数据中直接包含学生姓名，无需额外调用统一认证平台的接口
- 如果ID不存在，会返回错误信息

### 5.2 接收帧压缩文件任务示例

```javascript
// 接收帧压缩文件任务
const receiveFramesTask = async (id, token) => {
  try {
    const response = await fetch(`/api/framesZipFile/receiveTask/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    
    if (result.code === 200) {
      console.log('任务接收成功');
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
const framesZipFileId = 1;
const token = localStorage.getItem('token');
receiveFramesTask(framesZipFileId, token).then(success => {
  if (success) {
    alert('任务接收成功');
    // 刷新任务列表或页面
    location.reload();
  } else {
    alert('任务接收失败，请检查任务是否已被接收');
  }
});
```

**使用说明**:
- 需要先获取有效的Token
- 直接通过URL路径传递ID参数
- 使用 `Authorization: Bearer {token}` Header进行身份验证
- 成功后任务将被分配给当前学生
- 可以通过获取帧压缩文件信息接口查看任务是否被成功接收
- 如果任务已被其他学生接收，会返回错误信息

### 5.3 获取已接收任务列表示例

```javascript
// 获取已接收的帧压缩文件任务列表
const getReceivedTasks = async (token) => {
  try {
    const response = await fetch('/api/framesZipFile/receivedTasks', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    
    if (result.code === 200) {
      const tasks = result.data;
      console.log('已接收任务列表:', tasks);
      
      // 遍历任务
      tasks.forEach(task => {
        console.log('任务ID:', task.id);
        console.log('文件名:', task.framesZipFileName);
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
getReceivedTasks(token).then(tasks => {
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
- 使用 `Authorization: Bearer {token}` Header进行身份验证
- 返回的数据是该学生接手的全部帧压缩文件处理任务
- 可以根据 `taskStatus` 字段筛选已完成或未完成的任务
- 任务ID可用于后续的操作（如查看任务详情）
- 接收时间是任务被接收的时间

### 5.4 下载帧压缩文件示例

```javascript
// 下载帧压缩文件
const downloadFramesZipFile = async (taskId, token) => {
  try {
    const response = await fetch(`/api/framesZipFile/download/${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      console.error('下载失败:', errorBody?.message || response.statusText);
      return false;
    }

    const blob = await response.blob();
    const disposition = response.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="?([^"]+)"?/);
    const filename = match ? decodeURIComponent(match[1]) : `frames-task-${taskId}.zip`;

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();

    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    console.log('下载成功:', filename);
    return true;
  } catch (error) {
    console.error('下载错误:', error);
    return false;
  }
};

// 使用示例
const token = localStorage.getItem('token');
const taskId = 1;
downloadFramesZipFile(taskId, token);
```

**使用说明**:
- 需要先获取有效的Token
- 只能下载属于当前学生的任务文件
- 返回的是文件流，需要在前端使用 blob 方式创建下载
- 文件名从响应头 `Content-Disposition` 中解析，若无该头则使用默认命名

### 5.5 删除帧任务示例

```javascript
// 删除帧任务
const deleteFramesTask = async (taskId, token) => {
  try {
    const response = await fetch(`/api/framesZipFile/tasks/${taskId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();
    if (result.code === 200) {
      console.log('任务删除成功');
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
const token = localStorage.getItem('token');
const taskId = 1;
if (confirm('确定要删除该任务吗？删除后不可恢复')) {
  deleteFramesTask(taskId, token).then(success => {
    if (success) {
      alert('任务删除成功');
      location.reload();
    } else {
      alert('任务删除失败，请稍后重试');
    }
  });
}
```

**使用说明**:
- 需要先获取有效的Token
- 只能删除属于当前学生且未完成的任务
- 建议在前端增加二次确认提示，避免误删
- 删除成功后可刷新任务列表或重新加载页面

### 5.6 完成任务示例

```javascript
// 完成任务并上传模型文件
const completeFramesTask = async (taskId, file, token) => {
  try {
    // 验证文件是否选择
    if (!file) {
      console.error('请选择要上传的模型文件');
      return false;
    }

    // 创建 FormData 对象
    const formData = new FormData();
    formData.append('taskId', taskId.toString());
    formData.append('file', file);

    // 发送请求
    const response = await fetch('/api/framesZipFile/completeTask', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
        // 注意：不要手动设置 Content-Type，浏览器会自动设置为 multipart/form-data
      },
      body: formData
    });

    const result = await response.json();
    
    if (result.code === 200) {
      console.log('任务完成成功');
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

// 使用示例 - HTML 文件选择器
const handleFileUpload = async (taskId, token) => {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.zip,.rar,.7z,.tar,.gz'; // 限制文件类型（可选）
  
  fileInput.onchange = async (event) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    // 显示上传进度（可选）
    console.log('开始上传文件:', file.name);
    
    const success = await completeFramesTask(taskId, file, token);
    
    if (success) {
      alert('任务完成成功！');
      // 刷新任务列表或页面
      location.reload();
    } else {
      alert('任务完成失败，请检查文件格式或稍后重试');
    }
  };
  
  fileInput.click();
};

// 使用示例 - 直接调用
const token = localStorage.getItem('token');
const taskId = 1;
const file = document.getElementById('fileInput').files[0]; // 从文件输入框获取文件

if (file) {
  completeFramesTask(taskId, file, token).then(success => {
    if (success) {
      console.log('任务已完成');
    } else {
      console.log('任务完成失败');
    }
  });
}
```

**使用说明**:
- 需要先获取有效的Token
- 使用 FormData 构建请求体，包含 taskId 和 file 两个字段
- 不要手动设置 `Content-Type` 请求头，浏览器会自动设置为 `multipart/form-data` 并包含正确的边界值
- 只能完成属于当前学生且未完成的任务
- 上传的文件为模型文件压缩包，建议限制文件类型和大小
- 文件上传成功后，任务状态会自动更新为已完成
- 建议在前端显示上传进度和成功/失败提示
- 完成任务后可以刷新任务列表或重新加载页面

## 6. 数据模型

### 6.1 帧压缩文件信息视图对象 (FramesZipFileInfoVO)

```json
{
  "studentName": "张三",
  "zipFileName": "20251017-TuLou-abc123.zip",
  "uploadTime": "2025-10-17T16:35:12",
  "processStudentName": "李四"
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| studentName | String | 上传视频帧结果集的学生姓名 | NOT NULL |
| zipFileName | String | 压缩包文件名 | NOT NULL |
| uploadTime | LocalDateTime | 上传时间 | NOT NULL, 自动生成 |
| processStudentName | String | 处理该压缩包的学生姓名 | 可为空，如果已有人接手处理则显示学生姓名，否则为 null |

**使用场景**:
- 用于返回帧压缩文件详细信息接口
- 展示帧压缩文件的完整信息，包括上传者和处理者姓名
- 通过ID快速查询帧压缩文件信息

### 6.2 已接收任务视图对象 (ReceivedTasksVO)

```json
{
  "id": 1,
  "framesZipFileName": "20251017-TuLou-abc123.zip",
  "taskStatus": false,
  "receiveTime": "2025-10-17T16:35:12"
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | Long | 任务唯一标识符 | NOT NULL |
| framesZipFileName | String | 帧压缩包文件名 | NOT NULL |
| taskStatus | Boolean | 任务状态 | false 表示未完成，true 表示已完成 |
| receiveTime | LocalDateTime | 接收任务的时间 | NOT NULL, 自动生成 |

**使用场景**:
- 用于返回已接收任务列表接口
- 展示学生接收的帧压缩文件处理任务信息，包括任务状态
- 允许学生查看自己所有的任务（已完成和未完成）

### 6.3 完成任务请求对象 (CompleteTaskDTO)

```json
{
  "taskId": 1,
  "file": "<MultipartFile>"
}
```

**字段说明**:
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| taskId | Long | 帧任务唯一标识符 | NOT NULL |
| file | MultipartFile | 上传的模型文件压缩包 | NOT NULL |

**使用场景**:
- 用于完成任务接口的请求参数
- 包含任务ID和要上传的模型文件压缩包
- 文件可以是任意格式的压缩文件（如 .zip, .rar, .7z 等）
- 系统会根据对应的视频压缩包文件名自动生成模型文件名

## 7. 注意事项

1. **统一认证**: 用户认证功能由统一认证平台提供，详情请参考[统一认证接口文档](./统一认证.md)
2. **学生姓名**: 接口直接返回学生姓名（studentName和processStudentName），通过统一认证平台自动获取，无需额外调用
3. **学生信息获取**: 学生姓名通过统一认证平台获取，如果获取失败可能显示"未知学生"或返回异常
4. **文件存储**: 帧压缩文件保存在服务器的`uploads/Frames`目录
5. **数据验证**: 所有输入参数都会进行服务端验证
6. **错误处理**: 所有接口都返回统一的错误格式，便于前端处理
7. **响应格式**: 所有接口均使用统一的响应格式
8. **异常处理**: 所有业务异常都会转换为统一的错误响应格式
9. **公开接口**: `GET /api/framesZipFile/{id}` 是一个公开接口，无需Token验证即可访问
10. **ID验证**: 确保传入的ID是有效的数字，且对应的记录存在于数据库中
11. **接收任务接口**: `GET /api/framesZipFile/receiveTask/{id}` 需要Token验证，用于学生接收帧压缩文件处理任务
12. **任务接收**: 每个任务只能被一个学生接收，接收成功后会自动创建任务记录并更新处理学生ID
13. **任务状态**: 只能接收未分配的任务（processStudentTableId 为 null），已被接收的任务不能再次接收
14. **获取任务列表接口**: `GET /api/framesZipFile/receivedTasks` 需要Token验证，用于获取当前学生已接收的所有帧压缩文件处理任务列表
15. **任务列表**: 返回的任务列表包含已完成和未完成的任务，学生可以根据任务状态进行筛选和管理
16. **下载任务接口**: `GET /api/framesZipFile/download/{id}` 需要Token验证，仅允许下载当前学生的任务文件
17. **文件下载**: 下载接口返回文件流，若物理文件不存在或任务不属于当前学生会返回对应错误信息
18. **删除任务接口**: `DELETE /api/framesZipFile/tasks/{id}` 需要Token验证，仅允许删除当前学生未完成的任务
19. **任务删除**: 删除操作不可恢复，删除成功后帧压缩文件会重新回到待接收状态，若任务已完成将无法删除
20. **完成任务接口**: `POST /api/framesZipFile/completeTask` 需要Token验证，仅允许完成当前学生未完成的任务
21. **任务完成**: 完成任务时需要上传模型文件压缩包，文件会自动保存到服务器的 `uploads/Models` 目录
22. **文件命名规则**: 模型文件压缩包的文件名会根据对应的视频压缩包文件名自动生成，保持文件名前缀一致，仅扩展名可能不同
23. **文件上传格式**: 完成任务接口使用 `multipart/form-data` 格式上传文件，前端需要使用 FormData 构建请求体
24. **任务状态更新**: 完成任务后，任务状态会自动更新为已完成（taskStatus 为 true），无法再次完成
25. **模型文件关联**: 上传的模型文件会与对应的视频压缩包通过 videoZipFileTableId 关联，形成完整的三维重建流程数据链

## 8. 测试建议

### 8.1 接口测试工具
- Postman
- Insomnia
- curl命令
- 前端应用

### 8.2 测试用例
1. **获取帧压缩文件信息测试**: 测试通过ID获取帧压缩文件信息功能
    - 正常获取信息测试（有效ID）
    - ID不存在的场景测试
    - 无效ID格式测试（非数字）
    - 边界值测试（负数、0、超大数字）
2. **接收帧压缩文件任务测试**: 测试接收帧压缩文件任务功能
    - 正常接收任务测试（有效ID和Token）
    - Token验证失败测试
    - ID不存在的场景测试
    - 任务已被接收的测试
    - 接收任务后的状态更新测试
    - 任务记录创建测试
3. **获取已接收任务列表测试**: 测试获取已接收任务列表功能
    - 正常获取任务列表测试（有效Token）
    - Token验证失败测试
    - 有任务和无任务的场景测试
    - 任务状态筛选测试
    - 已完成和未完成任务展示测试
    - 任务信息完整性测试
4. **下载帧压缩文件测试**: 测试帧压缩文件下载功能
    - 正常下载测试（有效任务ID和Token）
    - Token验证失败测试
    - 任务不存在的场景测试
    - 下载非本人任务的权限测试
    - 物理文件缺失测试
    - 下载后的文件完整性验证
5. **删除帧任务测试**: 测试删除帧任务功能
    - 正常删除任务测试（有效任务ID和Token）
    - Token验证失败测试
    - 任务不存在的场景测试
    - 删除非本人任务的权限测试
    - 删除已完成任务的限制测试
    - 删除后帧压缩文件状态验证
6. **完成任务测试**: 测试完成任务功能
    - 正常完成任务测试（有效任务ID、Token和文件）
    - Token验证失败测试
    - 任务不存在的场景测试
    - 完成非本人任务的权限测试
    - 完成已完成任务的限制测试
    - 文件上传失败测试（文件过大、格式错误等）
    - 文件格式验证测试（支持多种压缩格式）
    - 完成任务后状态更新验证
    - 模型文件保存路径验证
    - 模型文件命名规则验证
7. **参数验证测试**: 测试各种边界条件和错误输入
7. **响应格式测试**: 验证接口返回统一的响应格式
8. **数据完整性测试**: 验证返回的数据字段是否完整
9. **异常处理测试**: 验证各种异常情况的错误响应

---

**文档版本**: v1.5  
**最后更新**: 2025-11-17  
**维护人员**: ZhengEnCi  
**技术栈**: Spring Boot 3.5.5 + Java 21 + PostgreSQL

