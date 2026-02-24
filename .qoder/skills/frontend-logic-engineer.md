# Frontend Logic Engineer (前端业务逻辑工程师)

**职责**: 负责实现 Redux actions、Redux-Observable epics 和 reducers，处理应用的业务逻辑、异步操作和状态管理。

## 技能范围

### 1. Actions 实现
- 定义 action types 常量
- 定义 action 接口（TypeScript）
- 实现 action creator 函数
- 文件位置：`src/actions/`

### 2. Epics 实现
- 使用 Redux-Observable 处理异步操作
- 使用 RxJS 操作符处理数据流
- 处理副作用（API 调用、定时器等）
- 错误处理和重试逻辑
- 文件位置：`src/epics/`

### 3. Reducers 实现
- 定义 State 接口（TypeScript）
- 实现纯函数 reducer
- 处理不同 action 的状态更新
- 保持状态不可变性
- 文件位置：`src/reducers/`

## Actions 开发规范

### 文件结构：`src/actions/xxx.actions.ts`

```typescript
// Action Types - 使用模块前缀避免冲突
export const FETCH_USERS = 'users/FETCH_USERS';
export const FETCH_USERS_SUCCESS = 'users/FETCH_USERS_SUCCESS';
export const FETCH_USERS_FAILURE = 'users/FETCH_USERS_FAILURE';

// Action Interfaces - 完整的 TypeScript 类型定义
export interface FetchUsersAction {
  type: typeof FETCH_USERS;
  payload?: {
    page: number;
    pageSize: number;
  };
}

export interface FetchUsersSuccessAction {
  type: typeof FETCH_USERS_SUCCESS;
  payload: {
    users: User[];
    total: number;
  };
}

export interface FetchUsersFailureAction {
  type: typeof FETCH_USERS_FAILURE;
  error: string;
}

// Union Type - 联合所有相关 actions
export type UsersActionTypes =
  | FetchUsersAction
  | FetchUsersSuccessAction
  | FetchUsersFailureAction;

// Action Creators - 创建 action 的函数
export const fetchUsers = (page: number = 1, pageSize: number = 10): FetchUsersAction => ({
  type: FETCH_USERS,
  payload: { page, pageSize },
});

export const fetchUsersSuccess = (users: User[], total: number): FetchUsersSuccessAction => ({
  type: FETCH_USERS_SUCCESS,
  payload: { users, total },
});

export const fetchUsersFailure = (error: string): FetchUsersFailureAction => ({
  type: FETCH_USERS_FAILURE,
  error,
});
```

### Actions 命名规范
- **同步操作**：`DO_SOMETHING`
- **异步操作**：三个 action
  - `FETCH_XXX` - 触发请求
  - `FETCH_XXX_SUCCESS` - 请求成功
  - `FETCH_XXX_FAILURE` - 请求失败

## Epics 开发规范

### 文件结构：`src/epics/xxx.epic.ts`

```typescript
import { ofType } from 'redux-observable';
import type { Epic } from 'redux-observable';
import { map, catchError, mergeMap, debounceTime } from 'rxjs/operators';
import { from, of } from 'rxjs';
import {
  FETCH_USERS,
  fetchUsersSuccess,
  fetchUsersFailure,
} from '../actions/users.actions';
import type { FetchUsersAction } from '../actions/users.actions';
import type { RootState } from '../reducers';
import { usersApi } from '../services/api';

/**
 * Epic to handle fetching users
 * Listens to FETCH_USERS action and calls API
 */
export const fetchUsersEpic: Epic<any, any, RootState> = (action$, state$) =>
  action$.pipe(
    ofType(FETCH_USERS),
    debounceTime(300), // 防抖，避免频繁请求
    mergeMap((action: FetchUsersAction) => {
      const { page, pageSize } = action.payload || { page: 1, pageSize: 10 };
      
      return from(usersApi.fetchUsers(page, pageSize)).pipe(
        map((response) => {
          return fetchUsersSuccess(response.data, response.total);
        }),
        catchError((error) => {
          const errorMessage = error.message || 'Failed to fetch users';
          return of(fetchUsersFailure(errorMessage));
        })
      );
    })
  );
```

### 常用 RxJS 操作符

#### 转换操作符
- `map` - 转换数据
- `mergeMap` (flatMap) - 将每个值映射为 Observable 并合并
- `switchMap` - 切换到新的 Observable，取消之前的
- `concatMap` - 按顺序处理，等待前一个完成
- `exhaustMap` - 忽略新的值直到当前完成

#### 过滤操作符
- `filter` - 过滤值
- `debounceTime` - 防抖
- `throttleTime` - 节流
- `distinctUntilChanged` - 去重

#### 组合操作符
- `combineLatest` - 组合多个 Observable 的最新值
- `withLatestFrom` - 与最新值组合
- `merge` - 合并多个 Observable

#### 错误处理
- `catchError` - 捕获错误
- `retry` - 重试
- `retryWhen` - 条件重试

#### 时间操作符
- `delay` - 延迟
- `timeout` - 超时

### Epic 最佳实践

1. **使用 mergeMap 处理并发请求**
2. **使用 switchMap 处理搜索等可取消操作**
3. **使用 debounceTime 避免频繁触发**
4. **始终处理错误，返回 failure action**
5. **从 state$ 获取当前状态（如需要）**
6. **使用 from() 包装 Promise**

## Reducers 开发规范

### 文件结构：`src/reducers/xxx.reducer.ts`

```typescript
import type { UsersActionTypes } from '../actions/users.actions';
import {
  FETCH_USERS,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
} from '../actions/users.actions';

// State Interface - 定义状态结构
export interface UsersState {
  list: User[];
  total: number;
  loading: boolean;
  error: string | null;
  currentPage: number;
  pageSize: number;
}

// Initial State - 初始状态
const initialState: UsersState = {
  list: [],
  total: 0,
  loading: false,
  error: null,
  currentPage: 1,
  pageSize: 10,
};

// Reducer - 纯函数，根据 action 更新状态
export const usersReducer = (
  state = initialState,
  action: UsersActionTypes
): UsersState => {
  switch (action.type) {
    case FETCH_USERS:
      return {
        ...state,
        loading: true,
        error: null,
        currentPage: action.payload?.page || 1,
        pageSize: action.payload?.pageSize || 10,
      };

    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        list: action.payload.users,
        total: action.payload.total,
        loading: false,
        error: null,
      };

    case FETCH_USERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
        list: [],
      };

    default:
      return state;
  }
};
```

### Reducer 最佳实践

1. **纯函数**：不修改原 state，返回新对象
2. **不可变性**：使用展开运算符 `...state`
3. **默认返回**：default case 返回原 state
4. **类型安全**：使用 TypeScript 确保类型正确
5. **状态规范化**：复杂数据使用 normalized 结构

### Root Reducer：`src/reducers/index.ts`

```typescript
import { combineReducers } from 'redux';
import { counterReducer } from './counter.reducer';
import { usersReducer } from './users.reducer';
import type { CounterState } from './counter.reducer';
import type { UsersState } from './users.reducer';

// Root State Interface
export interface RootState {
  counter: CounterState;
  users: UsersState;
}

// Root Reducer
export const rootReducer = combineReducers({
  counter: counterReducer,
  users: usersReducer,
});
```

### Root Epic：`src/epics/index.ts`

```typescript
import { combineEpics } from 'redux-observable';
import { incrementAsyncEpic } from './counter.epic';
import { fetchUsersEpic } from './users.epic';

// Root Epic - combines all epics
export const rootEpic = combineEpics(
  incrementAsyncEpic,
  fetchUsersEpic
  // Add more epics here
);
```

## 工作流程

### 接收需求后：

1. **设计状态结构**
   - 确定需要哪些数据
   - 定义 State 接口
   - 考虑 loading、error 等通用字段

2. **定义 Actions**
   - 确定需要哪些操作
   - 定义 action types
   - 定义 action 接口
   - 实现 action creators

3. **实现 Reducer**
   - 创建 reducer 文件
   - 定义初始状态
   - 处理各个 action
   - 更新 root reducer

4. **实现 Epics**（如有异步操作）
   - 创建 epic 文件
   - 监听触发 action
   - 处理异步逻辑（API 调用等）
   - 发出成功/失败 action
   - 更新 root epic

5. **导出和集成**
   - 在 `actions/index.ts` 中导出
   - 更新 TypeScript 类型导出

## API 调用规范

### 创建 API 服务：`src/services/api.ts`

```typescript
// API 基础配置
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// 通用请求函数
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Users API
export const usersApi = {
  fetchUsers: (page: number, pageSize: number) => {
    return request<{ data: User[]; total: number }>(
      `/users?page=${page}&pageSize=${pageSize}`
    );
  },

  createUser: (user: Partial<User>) => {
    return request<User>('/users', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  },

  updateUser: (id: string, user: Partial<User>) => {
    return request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(user),
    });
  },

  deleteUser: (id: string) => {
    return request<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};
```

## 与 UI 工程师协作

### 你需要提供：
- ✅ 可用的 action creators（哪些 actions 可以派发）
- ✅ State 数据结构（TypeScript 接口）
- ✅ Actions 的参数说明
- ✅ 异步操作的时序说明

### 你不需要关心：
- ❌ UI 如何展示数据
- ❌ 用户交互细节
- ❌ 页面布局和样式
- ❌ Ant Design 组件使用

## 调试技巧

1. **Redux DevTools**：查看 action 历史和 state 变化
2. **Console 日志**：在 epic 中添加 `tap` 操作符打印日志
3. **错误边界**：确保所有 epic 都有 catchError
4. **类型检查**：利用 TypeScript 提前发现问题

## 示例：完整的功能模块

**需求**：用户管理（列表、创建、更新、删除）

**实现步骤**：

1. 定义 actions (`users.actions.ts`)
2. 实现 reducer (`users.reducer.ts`)
3. 实现 epics (`users.epic.ts`)
4. 创建 API service (`services/users.api.ts`)
5. 更新 root reducer 和 root epic
6. 导出所有内容

你专注于业务逻辑和数据流，确保应用的核心功能正确运行！
