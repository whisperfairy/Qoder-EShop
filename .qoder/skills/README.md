# Frontend Development Skills

本项目包含两个专门的前端开发 Skills，用于分工协作开发 Redux-Observable + Ant Design 应用。

## Skills 概览

### 🎨 Frontend UI Engineer (前端页面工程师)
**文件**: `frontend-ui-engineer.md`

**职责**:
- 开发 React Container 组件
- 使用 Ant Design 构建用户界面
- 连接 Redux (使用 useAppDispatch 和 useAppSelector)
- 实现页面交互和用户体验

**擅长的任务**:
- 创建新的页面容器
- 设计和实现 UI 布局
- 集成 Ant Design 组件
- 处理用户交互事件

### ⚙️ Frontend Logic Engineer (前端业务逻辑工程师)
**文件**: `frontend-logic-engineer.md`

**职责**:
- 实现 Redux Actions (action types + creators)
- 实现 Redux-Observable Epics (异步逻辑)
- 实现 Redux Reducers (状态管理)
- 处理 API 调用和业务逻辑

**擅长的任务**:
- 定义新的 actions
- 实现异步操作（API 调用、定时器等）
- 管理应用状态
- 处理复杂的业务逻辑

## 如何使用

### 方式 1: 直接提及 Skill
在对话中直接提及 skill 名称，Qoder 会自动加载对应的 skill。

```
用户: 请前端页面工程师创建一个用户列表页面
```

```
用户: 请前端业务逻辑工程师实现获取用户列表的 action 和 epic
```

### 方式 2: 描述任务类型
Qoder 会根据任务类型自动选择合适的 skill。

```
用户: 创建一个表单页面用于添加新用户 
→ 自动触发 UI Engineer
```

```
用户: 实现用户登录的异步逻辑
→ 自动触发 Logic Engineer
```

### 方式 3: 使用 @ 符号
```
@frontend-ui-engineer 创建一个仪表盘页面
```

```
@frontend-logic-engineer 添加用户认证的 actions 和 epics
```

## 协作流程

推荐的开发流程：

```
1. 业务逻辑工程师实现后端逻辑
   ├── 定义 Actions (action types + creators)
   ├── 实现 Reducers (state management)
   └── 实现 Epics (async operations)

2. UI 工程师开发前端界面
   ├── 创建 Container 组件
   ├── 使用 useAppSelector 获取状态
   ├── 使用 useAppDispatch 派发 actions
   └── 使用 Ant Design 构建 UI
```

## 示例：开发用户管理功能

### Step 1: 业务逻辑工程师实现数据层

```
用户: @frontend-logic-engineer 实现用户管理功能，包括：
- 获取用户列表（支持分页）
- 创建新用户
- 更新用户信息
- 删除用户
```

业务逻辑工程师会创建：
- `src/actions/users.actions.ts` - 所有用户相关的 actions
- `src/reducers/users.reducer.ts` - 用户状态管理
- `src/epics/users.epic.ts` - API 调用和异步逻辑
- `src/services/users.api.ts` - API 服务层

### Step 2: UI 工程师实现界面层

```
用户: @frontend-ui-engineer 创建用户管理页面，包括：
- 用户列表（Table）
- 搜索和筛选功能
- 添加用户按钮和表单
- 编辑和删除操作
```

UI 工程师会创建：
- `src/containers/UserManagementContainer.tsx` - 用户管理页面容器

## 目录结构

```
.qoder/skills/
├── README.md                      # 本文件
├── frontend-ui-engineer.md        # UI 工程师 skill
└── frontend-logic-engineer.md     # 业务逻辑工程师 skill
```

## 技术栈

- **React 19.2** - UI 框架
- **TypeScript 5.9** - 类型系统
- **Redux 5.0** - 状态管理
- **Redux-Observable 3.0** - 异步处理
- **RxJS 7.8** - 响应式编程
- **Ant Design 6.3** - UI 组件库

## 更多信息

查看各个 skill 文件了解详细的：
- 开发规范
- 代码示例
- 最佳实践
- 常见问题

---

**提示**: 两个 skills 可以同时使用，相互配合完成复杂功能的开发！
