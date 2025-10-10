# 三维重建全流程文件智慧管理系统

## 项目概述

三维重建全流程文件智慧管理系统是一个基于Vue3 + TypeScript + Vite构建的现代化前端应用，用于管理三维重建项目的全流程文件处理。系统采用极简主义设计理念，提供简洁美观的用户界面，支持移动端和桌面端适配。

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

### 流程管理
- 数据采集：上传采集视频文件
- 抽帧收集：接收视频文件进行抽帧处理
- 重建收集：接收抽帧图片进行稀疏重建
- 高斯泼溅：接收重建数据进行高斯泼溅处理
- 模型打磨：接收高斯泼溅结果进行模型打磨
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
│   └── auth.ts            # 认证相关接口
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
│   ├── RegisterPage.vue  # 注册页面
│   ├── NavigationPage.vue # 导航页面
│   └── VideoUploadPage.vue # 视频上传页面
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

- `POST /api/users` - 用户注册
- `POST /api/users/login` - 用户登录
- `GET /api/users/name/{token}` - 根据Token查询用户姓名
- `GET /api/users/verifyToken/{token}` - 验证Token有效性
- `POST /api/videoZipFile` - 视频压缩包上传

### 接口规范

- **Base URL**: `http://localhost:8080/api`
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
2. 修改API基础URL配置（src/api/auth.ts）
3. 配置正确的域名和端口
4. 内网访问需要配置防火墙允许3000端口

### 内网访问配置

1. **前端服务**：Vite开发服务器已配置为 `host: '0.0.0.0'`，支持内网访问
2. **后端API**：已配置为内网IP `http://10.0.28.241:8080/api`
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

**项目版本**: v1.0.0  
**最后更新**: 2025-01-27  
**维护人员**: ZhengEnCi
