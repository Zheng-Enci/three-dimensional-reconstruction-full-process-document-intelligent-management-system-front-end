# 三维重建全流程文件智慧管理系统

## 项目概述

三维重建全流程文件智慧管理系统是一个基于Vue3 + TypeScript + Vite构建的现代化前端应用，用于管理三维重建项目的全流程文件处理。系统采用极简主义设计理念，提供简洁美观的用户界面，支持移动端和桌面端适配。

## 最新更新 (2025-11-19)

- ✅ **帧任务完成任务**：我的任务页面新增图片帧任务完成功能，支持上传模型文件压缩包完成任务，调用 `POST /api/framesZipFile/completeTask` 接口，使用 FormData 上传 taskId 和 file，完成任务后任务状态自动更新为已完成
- ✅ **帧任务删除**：`src/api/file/frames.api.ts` 新增 `deleteFramesTask` 封装，对接《Frames接口文档》中的 `DELETE /api/framesZipFile/tasks/{id}`，删除后自动释放任务占用
- ✅ **图片帧任务查看**：我的任务页面新增“图片帧任务”视图，直接调用《Frames接口文档》中的 `GET /api/framesZipFile/receivedTasks`，学生可快速查看自己接收的抽帧任务
- ✅ **任务操作隔离**：图片帧任务列表改为只读模式，避免与视频任务的下载、完成、删除操作混淆，交互更加清晰
- ✅ **接口封装同步**：在 `src/api/file/frames.api.ts` 中补充 `getReceivedFramesTasks` 方法与 `FramesTaskItem` 类型，确保与后端返回结构完全一致
- ✅ **夜间模式表头透明化**：重建收集页面夜间模式表格表头背景改为完全透明，统一透明度层级，保留数据行深色对比
- ✅ **一次性加载全部数据**：重建收集页面改为一次性加载全部数据，通过连续失败计数（连续10次失败）判断数据加载完成，简化用户交互流程
- ✅ **ID递增加载机制**：基于固定ID递增的拉取模式，使用while循环持续加载直到连续失败达到阈值，无需用户滚动触发
- ✅ **重建任务数据同步**：`FramesZipFileInfo` 类型替换为 `studentName`、`processStudentName` 字段，完全对齐《Frames接口文档》最新返回结构
- ✅ **抽帧任务展示优化**：重建收集页面表格改用学生姓名展示处理进度，并为未认领任务提供友好占位文案
- ✅ **抽帧任务接取**：重建收集页面新增“接收任务”按钮，调用 `GET /api/framesZipFile/receiveTask/{id}` 接口完成任务接取，并提供加载反馈与错误提示
- ✅ **接口变更记录**：README 新增重建任务接口字段更新说明，方便团队快速了解前端同步内容
- ✅ **统一认证平台集成**：登录接口迁移至统一认证平台（http://10.0.48.168:7001）
- ✅ **接口配置分离**：认证接口和业务接口使用独立的axios实例
- ✅ **主题切换优化**：所有页面主题切换统一使用`src/assets/AiWorkShop_icon.png`图标

## 技术栈

- **前端框架**: Vue 3.4.0 (Composition API)
- **开发语言**: TypeScript 5.0.0
- **构建工具**: Vite 5.0.0
- **UI组件库**: Element Plus 2.4.0
- **状态管理**: Pinia 2.1.7
- **路由管理**: Vue Router 4.2.5
- **HTTP客户端**: Axios 1.6.0
- **代码规范**: ESLint

## 功能特性

### 用户认证系统
- 用户注册：支持学号、姓名、密码注册
- 用户登录：JWT Token认证机制
- 自动跳转：Token有效时自动跳转到导航页
- 路由守卫：未登录用户自动跳转到登录页
- 用户姓名显示：所有页面显示用户真实姓名

### 文件管理
- 视频压缩包上传：支持.zip、.rar、.7z格式
- 文件大小限制：最大2GB
- 拖拽上传：支持拖拽文件到上传区域
- 上传进度：实时显示上传进度
- 文件验证：自动验证文件格式和大小
- 视频文件列表：查看所有已上传的视频文件
- 文件信息展示：显示文件名、上传时间、上传学生、处理状态
- 列表刷新：支持手动刷新视频文件列表
- 文件下载：支持下载已上传的视频压缩文件
- 任务接收：支持接收未分配的视频文件任务
- 我的任务：查看和管理自己接收的所有任务
- 多任务类型切换：支持切换不同类型的任务（视频、图片、重建等）
- 搜索筛选：支持按关键词搜索和状态筛选
- 自定义排序：支持最新优先和最早优先两种排序方式

### 流程管理
- 数据采集：上传采集视频文件
- 抽帧收集：查看已上传的视频文件列表，接收视频文件进行抽帧处理
- 重建收集：接收抽帧图片进行稀疏重建
- 高斯泼溅：接收重建数据进行高斯泼溅处理
- 模型打磨：接收高斯泼溅结果进行模型打磨
- 我的任务：查看和管理我接收的所有任务
- 流程管理：查看和管理所有流程状态

### 界面设计
- 极简主义设计风格
- 响应式布局，支持移动端和桌面端
- 现代化卡片式界面
- 流畅的交互动画效果
- 支持白天/黑夜主题切换

## 项目结构

```
src/
├── api/                    # API接口
│   ├── auth.ts           # 认证相关接口
│   ├── auth.api.ts       # 统一认证平台接口
│   ├── config.ts         # API配置
│   └── file.api.ts       # 文件管理接口
├── assets/                # 静态资源
│   └── AiWorkShop_icon.png
├── composables/           # 组合式函数
│   └── useTheme.ts       # 主题切换逻辑
├── router/                # 路由配置
│   └── index.ts
├── stores/                # 状态管理
│   └── user.ts           # 用户状态
├── views/                 # 页面组件
│   ├── LoginPage.vue     # 登录页面
│   ├── NavigationPage.vue # 导航页面
│   ├── VideoUploadPage.vue # 视频上传页面
│   ├── VideoListPage.vue # 视频文件列表页面
│   └── MyTasksPage.vue   # 我的任务页面
├── App.vue               # 根组件
└── main.ts               # 入口文件
```

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

访问地址：
- 本地访问：http://localhost:3000
- 内网访问：http://[你的IP地址]:3000

### 生产环境构建

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

## API接口

系统与后端API进行交互，后端采用Spring Boot 3.5.5 + Java 21 + PostgreSQL技术栈。

### 主要接口

#### 统一认证平台接口
- `POST /api/v1/students/login` - 学生登录（返回token和name）
- `POST /api/v1/students/validation-token` - Token验证
- `GET /api/v1/students/get-student-name` - 获取学生姓名
- `GET /api/v1/students/get-student-database-table-id` - 获取学生数据库ID

#### 业务接口
- `POST /api/videoZipFile` - 视频压缩包上传
- `GET /api/videoZipFile/public/all` - 获取所有视频压缩文件信息列表
- `GET /api/videoZipFile/download` - 下载视频压缩文件
- `POST /api/videoZipFile/accept-task` - 接收视频压缩文件任务
- `GET /api/videoZipFile/tasks` - 获取我的任务列表
- `GET /api/framesZipFile/{id}` - 根据ID获取抽帧压缩文件信息
- `GET /api/framesZipFile/receiveTask/{id}` - 接收抽帧压缩文件任务

### 接口规范

- **认证接口Base URL**: `http://10.0.48.168:7001/api/v1/students`
- **业务接口Base URL**: `/api` (通过Vite代理转发到后端服务)
- **Content-Type**: `application/json`
- **认证方式**: Bearer Token (JWT)

所有API接口均采用统一的响应格式：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 数据验证规则

- **学号**: 20-30开头的10位数字（如：20240101001）
- **姓名**: 2-20字符长度
- **密码**: 6-20字符长度
- **文件格式**: 支持.zip、.rar、.7z格式
- **文件大小**: 最大2GB

## 开发规范

### 代码规范
- 使用TypeScript进行类型检查
- 遵循ESLint代码规范
- 组件采用Composition API
- 使用Pinia进行状态管理

### 命名规范
- 组件名使用PascalCase
- 文件名使用PascalCase
- 变量名使用camelCase
- 常量使用UPPER_SNAKE_CASE

### 提交规范
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建过程或辅助工具的变动

## 部署说明

### 构建生产版本

```bash
npm run build
```

构建完成后，`dist`目录包含所有静态文件，可以部署到任何静态文件服务器。

### 环境配置

在部署前，请确保：

1. 后端API服务已启动
2. 统一认证平台服务已启动（http://10.0.48.168:7001）
3. 修改API基础URL配置（src/api/auth.ts）：
   - 认证接口：http://10.0.48.168:7001/api/v1/students
   - 业务接口：/api（通过Vite代理转发）
4. 配置正确的域名和端口
5. 内网访问需要配置防火墙允许3000端口

### 内网访问配置

1. **前端服务**：Vite开发服务器已配置为 `host: '0.0.0.0'`，支持内网访问
2. **后端API**：已配置为相对路径 `/api`，通过Vite代理转发到后端服务
3. **访问方式**：其他设备可通过 `http://[服务器IP]:3000` 访问前端应用
4. **防火墙**：确保3000端口（前端）和8080端口（后端）在防火墙中开放

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开Pull Request

## 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目维护者: ZhengEnCi
- 邮箱: zheng_enci@qq.com

---

**项目版本**: v2.4.1  
**最后更新**: 2025-11-19  
**维护人员**: ZhengEnCi
