# 后端Token验证问题分析

## 后端代码分析
```java
@PostMapping
public ApiResponse<String> uploadVideoZipFile(
    @ModelAttribute @Valid UploadVideoZipFileDTO uploadVideoZipFileDTO,
    @RequestHeader("Authorization") String token  // 从header获取，包含"Bearer "
) throws IOException {
    String jwtToken = token.replace("Bearer ", "");  // 去掉Bearer前缀
    videoZipFileServiceImpl.uploadVideoZipFile(uploadVideoZipFileDTO, jwtToken);
    return ApiResponse.ok("上传成功");
}
```

## 请求格式验证

### ✅ 正确的请求（当前）
```
Request URL: http://10.0.48.241:8080/api/videoZipFile
Headers:
  Authorization: Bearer eyJ...
  Content-Type: multipart/form-data; boundary=----WebKitFormBoundary
Body:
  videoZipFileName: "文件名"
  videoZipFile: (binary)
```

所有格式都正确，但返回"Bad authority"。

## 问题根源

### "Bad authority"错误含义
这个错误通常意味着后端在验证token时失败，可能原因：

1. **统一认证平台连接失败**
   - 后端调用统一认证平台验证token
   - 统一认证平台服务未启动或无法连接

2. **Token验证逻辑错误**
   - 后端期望从统一认证平台验证token
   - 但统一认证平台返回失败

3. **学生数据库ID获取失败**
   - 后端尝试通过token获取学生数据库ID
   - 统一认证平台无法提供该ID

## 接口文档说明
根据`InterfaceDocument.md`第173行：
> 系统会自动通过Token获取用户数据库ID并关联到文件记录

这意味着后端需要：
1. 通过token调用统一认证平台
2. 获取学生数据库ID
3. 验证token是否有效

## 可能的后端服务逻辑
```java
// 伪代码
public void uploadVideoZipFile(UploadVideoZipFileDTO dto, String token) {
    // 1. 调用统一认证平台验证token
    if (!统一认证平台.verifyToken(token)) {
        throw new Exception("Bad authority");
    }
    
    // 2. 获取学生数据库ID
    Long studentId = 统一认证平台.getStudentDatabaseId(token);
    
    // 3. 保存文件并关联学生ID
    saveFile(dto, studentId);
}
```

## 解决方案

### 选项1：联系后端开发者
- 确认统一认证平台服务是否启动
- 检查token验证逻辑是否正确
- 验证网络连接是否正常

### 选项2：临时跳过验证
如果后端提供测试模式，可以临时跳过token验证：
```java
// 测试代码
String jwtToken = token.replace("Bearer ", "");
// 跳过验证直接返回成功
```

### 选项3：检查统一认证平台状态
确认统一认证平台服务可访问：
```bash
curl http://10.0.48.168:7001/api/v1/students/validation-token?token=...
```

## 前端已经正确实现
- ✅ URL格式正确，无query参数
- ✅ Authorization header正确携带token
- ✅ Content-Type正确，包含boundary
- ✅ FormData参数正确添加

## 下一步
需要后端开发者检查：
1. 统一认证平台的连接状态
2. Token验证的实现逻辑
3. "Bad authority"错误的具体原因
