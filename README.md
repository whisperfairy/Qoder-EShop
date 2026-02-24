# React + TypeScript + Vite + Redux-Observable + Ant Design + Node.js BFF

一个功能完整的全栈开发模板，包含前端 React 应用和 Node.js BFF (Backend For Frontend) 层。

## 🎯 项目特性

### 前端技术栈
- **React 19.2** - 最新的 React 框架
- **TypeScript 5.9** - 类型安全的 JavaScript
- **Vite 7.3** - 快速的构建工具，支持 HMR
- **Redux 5.0** - 状态管理
- **Redux-Observable 3.0** - 基于 RxJS 的异步中间件
- **Ant Design 6.3** - 企业级 UI 组件库
- **RxJS 7.8** - 响应式编程库

### 后端技术栈
- **Node.js** - JavaScript 运行时
- **Express 5** - Web 框架
- **TypeScript** - 类型安全
- **tsx** - TypeScript 执行器
- **nodemon** - 开发热重载
- **cors** - 跨域资源共享
- **dotenv** - 环境变量管理

## 📁 项目结构

```
.
├── src/                      # 前端源代码
│   ├── actions/              # Redux actions
│   ├── reducers/             # Redux reducers
│   ├── epics/                # Redux-Observable epics
│   ├── store/                # Redux store 配置
│   ├── types/                # TypeScript 类型定义
│   ├── containers/           # 页面容器组件
│   ├── assets/               # 静态资源
│   ├── App.tsx               # 根组件
│   └── main.tsx              # 应用入口
│
├── server/                   # 后端源代码 (BFF 层)
│   ├── config/               # 配置文件
│   ├── types/                # TypeScript 类型定义
│   ├── utils/                # 工具函数
│   │   ├── response.ts       # 响应助手
│   │   └── logger.ts         # 日志工具
│   ├── middlewares/          # Express 中间件
│   │   ├── errorHandler.ts  # 错误处理
│   │   └── requestLogger.ts # 请求日志
│   ├── services/             # 业务逻辑层
│   ├── controllers/          # 控制器层
│   ├── routes/               # 路由层
│   ├── app.ts                # Express 应用配置
│   └── index.ts              # 服务器入口
│
├── .qoder/                   # Qoder AI 技能配置
│   └── skills/
│       ├── frontend-ui-engineer.md         # 前端 UI 工程师
│       ├── frontend-logic-engineer.md      # 前端业务逻辑工程师
│       └── backend-bff-engineer.md         # 后端 BFF 工程师
│
├── .env                      # 环境变量配置
├── .env.example              # 环境变量示例
├── nodemon.json              # nodemon 配置
├── tsconfig.json             # 前端 TypeScript 配置
├── tsconfig.server.json      # 后端 TypeScript 配置
├── vite.config.ts            # Vite 配置
└── package.json              # 项目依赖
```

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 环境配置

复制环境变量示例文件并配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置必要的环境变量：

```bash
# 服务器配置
PORT=3000
NODE_ENV=development

# CORS 配置
CORS_ORIGIN=http://localhost:5173

# 日志级别
LOG_LEVEL=debug

# 外部 API（如需要）
EXTERNAL_API_URL=
EXTERNAL_API_KEY=
```

## 💻 开发模式

### 启动前端开发服务器

```bash
pnpm dev
```

前端应用将在 `http://localhost:5173` 启动。

### 启动后端开发服务器

```bash
pnpm dev:server
```

后端 API 服务将在 `http://localhost:3000` 启动。
- API 端点：`http://localhost:3000/api/v1`
- 健康检查：`http://localhost:3000/api/v1/health`

### 同时启动前后端

```bash
pnpm dev:all
```

该命令会并发启动前端和后端开发服务器，方便全栈开发。

## 🏗️ 生产构建

### 构建前端

```bash
pnpm build
```

构建产物将输出到 `dist/` 目录。

### 构建后端

```bash
pnpm build:server
```

构建产物将输出到 `dist/server/` 目录。

### 启动生产环境后端服务器

```bash
pnpm start:server
```

## 📝 开发规范

### 前端开发

项目采用模块化的 Redux-Observable 架构：

#### 1. Actions（`src/actions/`）
- 定义 action types 常量
- 定义 action 接口（TypeScript）
- 实现 action creator 函数

#### 2. Reducers（`src/reducers/`）
- 定义 State 接口
- 实现纯函数 reducer
- 使用 combineReducers 组合

#### 3. Epics（`src/epics/`）
- 使用 Redux-Observable 处理异步操作
- 使用 RxJS 操作符
- 使用 combineEpics 组合

#### 4. Containers（`src/containers/`）
- 使用 `useAppDispatch` 派发 actions
- 使用 `useAppSelector` 选择 state
- 使用 Ant Design 构建 UI

### 后端开发

项目采用三层架构：

#### 1. Routes（`server/routes/`）
- 定义 RESTful API 端点
- 使用 Express Router

#### 2. Controllers（`server/controllers/`）
- 处理 HTTP 请求和响应
- 参数验证
- 调用 Service 层

#### 3. Services（`server/services/`）
- 实现业务逻辑
- 数据处理和转换
- 调用外部 API

## 🎭 AI 协作开发（Qoder Skills）

项目内置了三个专门的 AI Skills，用于协作开发：

### 1. Frontend UI Engineer（前端页面工程师）
负责开发 React 容器组件，使用 Ant Design 构建用户界面。

**使用方式**：
```
@frontend-ui-engineer 创建用户列表页面
```

### 2. Frontend Logic Engineer（前端业务逻辑工程师）
负责实现 Redux Actions、Epics、Reducers，处理业务逻辑和异步操作。

**使用方式**：
```
@frontend-logic-engineer 实现用户管理功能
```

### 3. Backend BFF Engineer（后端 BFF 工程师）
负责开发 Node.js BFF 层，处理 API 路由、业务逻辑和数据聚合。

**使用方式**：
```
@backend-bff-engineer 创建商品管理 API
```

查看 `.qoder/skills/` 目录了解详细的开发规范和最佳实践。

## 🔧 API 示例

### 用户管理 API

项目已包含完整的用户管理 API 示例：

- `GET /api/v1/users` - 获取用户列表（支持分页）
- `GET /api/v1/users/:id` - 获取单个用户
- `POST /api/v1/users` - 创建用户
- `PUT /api/v1/users/:id` - 更新用户
- `DELETE /api/v1/users/:id` - 删除用户

### 请求示例

```bash
# 获取用户列表
curl http://localhost:3000/api/v1/users?page=1&pageSize=10

# 创建用户
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# 更新用户
curl -X PUT http://localhost:3000/api/v1/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}'

# 删除用户
curl -X DELETE http://localhost:3000/api/v1/users/1
```

### 响应格式

所有 API 响应遵循统一格式：

```json
{
  "success": true,
  "data": {},
  "message": "Success",
  "timestamp": "2026-02-24T00:00:00.000Z"
}
```

分页响应格式：

```json
{
  "success": true,
  "data": {
    "data": [],
    "total": 100,
    "page": 1,
    "pageSize": 10,
    "totalPages": 10
  },
  "message": "Success",
  "timestamp": "2026-02-24T00:00:00.000Z"
}
```

## 🛠️ 工具和命令

### 开发命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动前端开发服务器 |
| `pnpm dev:server` | 启动后端开发服务器 |
| `pnpm dev:all` | 同时启动前后端开发服务器 |
| `pnpm build` | 构建前端生产版本 |
| `pnpm build:server` | 构建后端生产版本 |
| `pnpm start:server` | 启动后端生产服务器 |
| `pnpm lint` | 运行 ESLint 检查 |
| `pnpm preview` | 预览前端构建产物 |

### 日志级别

可通过环境变量 `LOG_LEVEL` 设置日志级别：
- `debug` - 显示所有日志
- `info` - 显示信息、警告和错误
- `warn` - 显示警告和错误
- `error` - 仅显示错误

## 📚 技术文档

- [React 文档](https://react.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [Vite 文档](https://vitejs.dev/)
- [Redux 文档](https://redux.js.org/)
- [Redux-Observable 文档](https://redux-observable.js.org/)
- [RxJS 文档](https://rxjs.dev/)
- [Ant Design 文档](https://ant.design/)
- [Express 文档](https://expressjs.com/)

## 🎨 架构设计

### 前端架构

```
用户交互
    ↓
Container (UI)
    ↓
dispatch(action)
    ↓
Epic (异步处理) → Reducer (状态更新)
    ↓
Store (状态管理)
    ↓
Container (UI 更新)
```

### 后端架构

```
HTTP 请求
    ↓
Middleware (日志/认证)
    ↓
Router (路由匹配)
    ↓
Controller (请求处理)
    ↓
Service (业务逻辑)
    ↓
外部 API / 数据库
    ↓
响应返回
```

## 🔐 安全建议

1. **环境变量**：敏感信息（API Key、密钥等）应存储在 `.env` 文件中，不要提交到版本控制
2. **CORS 配置**：生产环境中应配置正确的 CORS 白名单
3. **参数验证**：所有 API 输入都应进行验证
4. **错误处理**：不要在生产环境中暴露详细的错误堆栈信息
5. **日志管理**：避免记录敏感信息

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**提示**：这是一个功能完整的全栈开发模板，包含前端 React 应用和后端 BFF 层，适合快速启动项目开发。
