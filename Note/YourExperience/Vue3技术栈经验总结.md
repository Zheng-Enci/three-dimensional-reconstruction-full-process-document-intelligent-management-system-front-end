# Vue3技术栈经验总结

## 核心技术栈
- **Vue3**: Composition API模式，提升代码可维护性
- **Element Plus**: 现代化UI组件库
- **Pinia**: 状态管理，替代Vuex
- **Vue Router**: 路由管理
- **Axios**: HTTP请求库
- **TypeScript**: 类型安全
- **Vite**: 构建工具

## 项目架构经验

### 1. 项目结构设计
```
src/
├── api/           # API接口封装
├── assets/        # 静态资源
├── composables/   # 组合式函数
├── router/        # 路由配置
├── stores/        # 状态管理
└── views/         # 页面组件
```

### 2. 多端适配策略
- 手机端：原文件名 + Mobile.vue
- 电脑端：原文件名 + Desktop.vue  
- 平板端：原文件名 + Tablet.vue
- 原文件作为设备检测入口

### 3. 主题系统实现
- 通过点击AiWorkShop_icon.png实现主题切换
- 使用CSS变量和类名控制主题
- 各页面主题状态统一管理

## 开发最佳实践

### 1. 代码规范
- 无注释代码要求
- ESLint规范遵循
- 模块化封装
- 功能单元独立

### 2. 用户体验优化
- 极简主义设计
- 响应式布局
- 加载状态处理
- 错误处理机制

### 3. 性能优化
- 组件懒加载
- 图片资源优化
- 缓存策略
- 代码分割

## 常见问题解决方案

### 1. Token验证机制
- 路由守卫实现
- 自动跳转逻辑
- 过期处理

### 2. 状态管理
- Pinia store设计
- 数据持久化
- 状态同步

### 3. 接口对接
- Axios配置
- 错误处理
- 请求拦截

## 技术难点攻克

### 1. 设备检测
- navigator.userAgent检测
- 屏幕尺寸判断
- 触摸支持检测

### 2. 主题切换
- CSS变量动态更新
- 状态持久化
- 跨组件同步

### 3. 权限控制
- 路由权限
- 组件权限
- API权限

## 项目经验总结

### 1. 人力资源管理系统
- Spring Boot + Vue3全栈开发
- JWT认证机制
- Element Plus UI组件

### 2. AI坊学生管理系统
- 分时段签到功能
- 数据可视化看板
- 权限分级管理

### 3. 三维重建管理系统
- 文件流程管理
- 多用户协作
- 异常处理机制

## 技术成长轨迹

### 2024年
- Python二级证书
- 蓝桥杯三等奖
- 工业互联网认证

### 2025年
- EduBot项目开发
- ROS小车控制
- 中科院项目合作
- 专利发明参与

## 统一认证平台集成 (2025-01-27)

### 接口配置分离
- 创建authApi和fileApi两个独立axios实例
- authApi连接统一认证平台（http://10.0.48.168:7001）
- fileApi连接本地API服务（/api）

### 登录逻辑优化
- 新接口返回`{ token, name }`对象
- 直接解构获取token和name
- 简化用户名获取逻辑

### Token验证简化
- 统一使用API验证
- 移除JWT解码逻辑
- 依赖后端返回结果

### 接口路径
- 登录: POST /api/v1/students/login
- Token验证: POST /api/v1/students/validation-token
- 获取姓名: GET /api/v1/students/get-student-name
