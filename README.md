# TodoList Web Pro 项目文档

## 项目简介
TodoList Web Pro 是一个全功能的任务管理系统，帮助用户高效地组织和跟踪日常任务。系统支持用户注册、登录、任务CRUD操作、状态切换、优先级设置、截止日期管理以及任务统计等功能。

## 技术栈

### 前端技术栈
- **框架**: React 18.2.0
- **构建工具**: Vite 5.0.8
- **路由**: React Router 6.22.0
- **HTTP客户端**: Axios 1.6.7
- **图表库**: Recharts 2.10.4
- **开发环境**: Node.js

### 后端技术栈
- **框架**: Spring Boot 3.2.2
- **编程语言**: Java 21
- **数据库**: PostgreSQL
- **ORM**: Hibernate/JPA
- **安全认证**: Spring Security + JWT (0.11.5)
- **构建工具**: Maven
- **API文档**: 基于RESTful设计

## 项目结构

```
e:\Project\AI Project
├── .gitignore         # Git忽略文件配置
├── backend/           # 后端Spring Boot项目
│   ├── pom.xml        # Maven项目配置文件
│   └── src/           # 后端源码
├── frontend/          # 前端React项目
│   ├── index.html     # HTML入口文件
│   ├── package.json   # NPM依赖配置
│   ├── vite.config.js # Vite配置
│   └── src/           # 前端源码
└── README.md          # 项目文档
```

### 后端主要模块
- **Controller**: 处理HTTP请求，提供RESTful API
- **Service**: 实现业务逻辑
- **Repository**: 数据访问层，与数据库交互
- **Model**: 数据模型实体类
- **DTO**: 数据传输对象，用于前后端数据交互
- **Security**: 认证和授权相关组件

### 前端主要模块
- **Pages**: 页面组件
- **Components**: 可复用UI组件
- **Context**: 全局状态管理
- **API**: 与后端通信的服务

## 快速开始

### 前置条件
- JDK 21 或更高版本
- Node.js 18 或更高版本
- PostgreSQL 数据库
- Maven 3.6+ 或使用IDE内置的Maven

### 后端设置

1. **配置数据库**
   - 创建PostgreSQL数据库：`todo_db`
   - 创建用户并设置密码（默认：用户名`postgres`，密码`admin123`）
   
   如果需要修改数据库配置，请编辑 `backend/src/main/resources/application.properties` 文件：
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/todo_db
   spring.datasource.username=postgres
   spring.datasource.password=admin123
   ```

2. **启动后端服务**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   后端服务将在 http://localhost:8080 启动

### 前端设置

1. **安装依赖**
   ```bash
   cd frontend
   npm install
   ```

2. **启动前端开发服务器**
   ```bash
   npm run dev
   ```
   前端服务将在 http://localhost:3000 启动

## 功能说明

### 用户认证
- **注册**: 创建新用户账户
- **登录**: 用户身份验证，获取JWT令牌
- **注销**: 清除用户会话

### 任务管理
- **创建任务**: 添加新的待办事项，设置标题、描述、优先级、截止日期和标签
- **查看任务**: 显示所有任务列表，支持按不同条件筛选和排序
- **更新任务**: 编辑现有任务的各种属性
- **删除任务**: 移除不需要的任务（带确认提示）
- **完成任务**: 切换任务的完成状态

### 任务统计
- 提供任务完成情况的统计信息
- 使用图表可视化展示任务完成率

## API文档

### 用户认证相关API

#### 注册新用户
- **URL**: `/api/auth/register`
- **方法**: `POST`
- **请求体**: 
  ```json
  {
    "username": "example",
    "email": "example@test.com",
    "password": "password"
  }
  ```
- **响应**: 用户信息和JWT令牌

#### 用户登录
- **URL**: `/api/auth/login`
- **方法**: `POST`
- **请求体**: 
  ```json
  {
    "username": "example",
    "password": "password"
  }
  ```
- **响应**: JWT令牌和用户信息

### 任务管理相关API

#### 获取所有任务
- **URL**: `/api/tasks`
- **方法**: `GET`
- **请求头**: `Authorization: Bearer {token}`
- **响应**: 任务列表

#### 创建新任务
- **URL**: `/api/tasks`
- **方法**: `POST`
- **请求头**: `Authorization: Bearer {token}`
- **请求体**: 
  ```json
  {
    "title": "任务标题",
    "description": "任务描述",
    "priority": "HIGH",
    "dueDate": "2023-12-31",
    "tag": "WORK",
    "completed": false
  }
  ```
- **响应**: 创建的任务信息

#### 更新任务
- **URL**: `/api/tasks/{id}`
- **方法**: `PUT`
- **请求头**: `Authorization: Bearer {token}`
- **请求体**: 更新后的任务信息
- **响应**: 更新后的任务信息

#### 删除任务
- **URL**: `/api/tasks/{id}`
- **方法**: `DELETE`
- **请求头**: `Authorization: Bearer {token}`
- **响应**: 成功或失败消息

#### 切换任务完成状态
- **URL**: `/api/tasks/{id}/toggle`
- **方法**: `PUT`
- **请求头**: `Authorization: Bearer {token}`
- **请求体**: 
  ```json
  {
    "completed": true
  }
  ```
- **响应**: 更新后的任务信息

#### 获取任务统计信息
- **URL**: `/api/tasks/statistics`
- **方法**: `GET`
- **请求头**: `Authorization: Bearer {token}`
- **响应**: 任务统计数据

## 配置说明

### 后端配置 (application.properties)
- **服务器端口**: 默认8080
- **数据库连接信息**: PostgreSQL配置
- **JWT配置**: 密钥和过期时间设置
- **CORS配置**: 允许前端跨域访问

### 前端配置
- **环境变量**: 可以通过创建 `.env` 文件设置API基础URL
- **路由配置**: 在 `App.jsx` 中配置页面路由

## 开发说明

### 代码风格
- 后端使用Java编码规范
- 前端遵循React最佳实践，使用函数组件和Hooks

### 错误处理
- 前后端均实现了全局错误处理机制
- 提供友好的错误提示给用户

## 部署说明

### 后端部署
1. 构建JAR包
   ```bash
   cd backend
   mvn clean package
   ```

2. 运行JAR包
   ```bash
   java -jar target/todo-backend-1.0.0.jar
   ```

### 前端部署
1. 构建静态文件
   ```bash
   cd frontend
   npm run build
   ```

2. 部署dist目录到Web服务器（如Nginx、Apache等）

## 常见问题

1. **数据库连接失败**
   - 检查PostgreSQL服务是否启动
   - 确认数据库名称、用户名和密码是否正确
   - 检查防火墙设置是否允许连接

2. **CORS错误**
   - 确保后端配置了正确的允许 origins
   - 检查请求头中的Authorization令牌是否正确

3. **任务状态更新错误**
   - 确保前端发送的请求格式与后端API要求一致
   - 检查网络连接是否正常

## 版本信息
- 当前版本: 1.0.0
- 发布日期: 2024年