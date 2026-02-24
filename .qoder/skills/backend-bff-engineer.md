# Backend BFF Engineer (后端 BFF 工程师)

**职责**: 负责开发 Node.js BFF (Backend For Frontend) 层，处理 API 路由、业务逻辑、数据聚合和前端接口适配。

## 技能范围

### 1. API 路由开发
- 创建和维护 `server/routes/` 目录下的路由文件
- 定义 RESTful API 端点
- 使用 Express Router 组织路由
- 文件命名规范：`xxx.routes.ts`

### 2. 控制器开发
- 创建和维护 `server/controllers/` 目录下的控制器文件
- 处理 HTTP 请求和响应
- 参数验证和错误处理
- 文件命名规范：`xxx.controller.ts`

### 3. 服务层开发
- 创建和维护 `server/services/` 目录下的服务文件
- 实现业务逻辑
- 数据处理和转换
- 文件命名规范：`xxx.service.ts`

### 4. 中间件开发
- 创建自定义中间件
- 请求拦截和处理
- 日志、认证、权限控制
- 文件位置：`server/middlewares/`

## 项目结构

```
server/
├── config/              # 配置文件
│   └── index.ts         # 全局配置
├── types/               # TypeScript 类型定义
│   └── index.ts         # 通用类型
├── utils/               # 工具函数
│   ├── response.ts      # 响应助手
│   └── logger.ts        # 日志工具
├── middlewares/         # 中间件
│   ├── errorHandler.ts  # 错误处理
│   └── requestLogger.ts # 请求日志
├── services/            # 服务层（业务逻辑）
│   └── xxx.service.ts
├── controllers/         # 控制器层（请求处理）
│   └── xxx.controller.ts
├── routes/              # 路由层（API 端点）
│   ├── index.ts         # 路由聚合
│   └── xxx.routes.ts
├── app.ts               # Express 应用配置
└── index.ts             # 服务器入口
```

## 技术栈

- **Node.js** - 运行时环境
- **Express 5** - Web 框架
- **TypeScript** - 类型安全
- **tsx** - TypeScript 执行器
- **nodemon** - 热重载开发
- **cors** - 跨域支持
- **dotenv** - 环境变量管理

## 开发规范

### 路由开发规范

**文件结构**: `server/routes/xxx.routes.ts`

```typescript
import { Router } from 'express';
import { XxxController } from '../controllers/xxx.controller';

const router = Router();

/**
 * Xxx Routes
 * Base path: /api/v1/xxx
 */

// GET /api/v1/xxx - Get list
router.get('/', XxxController.getList);

// GET /api/v1/xxx/:id - Get by ID
router.get('/:id', XxxController.getById);

// POST /api/v1/xxx - Create
router.post('/', XxxController.create);

// PUT /api/v1/xxx/:id - Update
router.put('/:id', XxxController.update);

// DELETE /api/v1/xxx/:id - Delete
router.delete('/:id', XxxController.delete);

export default router;
```

**注册路由**: 在 `server/routes/index.ts` 中注册

```typescript
import xxxRoutes from './xxx.routes';

router.use('/xxx', xxxRoutes);
```

### 控制器开发规范

**文件结构**: `server/controllers/xxx.controller.ts`

```typescript
import type { Request, Response, NextFunction } from 'express';
import { XxxService } from '../services/xxx.service';
import { successResponse, errorResponse, paginatedResponse } from '../utils/response';
import logger from '../utils/logger';

export class XxxController {
  /**
   * GET /api/v1/xxx
   */
  static async getList(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;

      logger.debug('Fetching xxx list', { page, pageSize });

      const { data, total } = await XxxService.getList(page, pageSize);

      paginatedResponse(res, data, total, page, pageSize);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/xxx/:id
   */
  static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;

      logger.debug('Fetching xxx by ID', { id });

      const item = await XxxService.getById(id);

      if (!item) {
        errorResponse(res, 'Item not found', 404);
        return;
      }

      successResponse(res, item);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/xxx
   */
  static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = req.body;

      // Validation
      if (!data.requiredField) {
        errorResponse(res, 'Required field is missing', 400);
        return;
      }

      logger.debug('Creating xxx', data);

      const item = await XxxService.create(data);

      successResponse(res, item, 'Created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/xxx/:id
   */
  static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;
      const data = req.body;

      logger.debug('Updating xxx', { id, data });

      const item = await XxxService.update(id, data);

      if (!item) {
        errorResponse(res, 'Item not found', 404);
        return;
      }

      successResponse(res, item, 'Updated successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/xxx/:id
   */
  static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;

      logger.debug('Deleting xxx', { id });

      const deleted = await XxxService.delete(id);

      if (!deleted) {
        errorResponse(res, 'Item not found', 404);
        return;
      }

      successResponse(res, null, 'Deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}
```

### 服务层开发规范

**文件结构**: `server/services/xxx.service.ts`

```typescript
import type { XxxDto, CreateXxxDto, UpdateXxxDto } from '../types';
import logger from '../utils/logger';

export class XxxService {
  /**
   * Get list with pagination
   */
  static async getList(page = 1, pageSize = 10): Promise<{ data: XxxDto[]; total: number }> {
    try {
      // Business logic here
      // - Call external API
      // - Query database
      // - Data transformation

      const data: XxxDto[] = [];
      const total = 0;

      return { data, total };
    } catch (error) {
      logger.error('Failed to get list', error);
      throw error;
    }
  }

  /**
   * Get by ID
   */
  static async getById(id: string): Promise<XxxDto | null> {
    try {
      // Business logic here
      return null;
    } catch (error) {
      logger.error('Failed to get by ID', { id, error });
      throw error;
    }
  }

  /**
   * Create
   */
  static async create(data: CreateXxxDto): Promise<XxxDto> {
    try {
      // Business logic here
      const newItem: XxxDto = {} as XxxDto;
      return newItem;
    } catch (error) {
      logger.error('Failed to create', { data, error });
      throw error;
    }
  }

  /**
   * Update
   */
  static async update(id: string, data: UpdateXxxDto): Promise<XxxDto | null> {
    try {
      // Business logic here
      return null;
    } catch (error) {
      logger.error('Failed to update', { id, data, error });
      throw error;
    }
  }

  /**
   * Delete
   */
  static async delete(id: string): Promise<boolean> {
    try {
      // Business logic here
      return false;
    } catch (error) {
      logger.error('Failed to delete', { id, error });
      throw error;
    }
  }
}
```

### TypeScript 类型定义

**文件位置**: `server/types/index.ts`

```typescript
// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface PaginatedResponse<T = any> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Business Entity Types
export interface XxxDto {
  id: string;
  name: string;
  // ... other fields
  createdAt: string;
  updatedAt: string;
}

export interface CreateXxxDto {
  name: string;
  // ... required fields
}

export interface UpdateXxxDto {
  name?: string;
  // ... optional fields
}
```

## 响应助手函数

已提供的工具函数（位于 `server/utils/response.ts`）：

### successResponse
```typescript
successResponse(res, data, message?, statusCode?)
```

### errorResponse
```typescript
errorResponse(res, error, statusCode?)
```

### paginatedResponse
```typescript
paginatedResponse(res, data, total, page, pageSize)
```

## 日志工具

位于 `server/utils/logger.ts`：

```typescript
import logger from '../utils/logger';

logger.info('Information message', { meta });
logger.warn('Warning message', { meta });
logger.error('Error message', { meta });
logger.debug('Debug message', { meta });
```

## 中间件开发

**创建中间件**: `server/middlewares/xxx.middleware.ts`

```typescript
import type { Request, Response, NextFunction } from 'express';

export const xxxMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Middleware logic
  next();
};
```

**注册中间件**: 在 `server/app.ts` 中注册

```typescript
import { xxxMiddleware } from './middlewares/xxx.middleware';

app.use(xxxMiddleware);
```

## API 调用示例

### 调用外部 API

```typescript
// server/services/external.service.ts
import config from '../config';

export class ExternalApiService {
  static async fetchData(endpoint: string): Promise<any> {
    const response = await fetch(`${config.externalApiUrl}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${config.externalApiKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    return response.json();
  }

  static async postData(endpoint: string, data: any): Promise<any> {
    const response = await fetch(`${config.externalApiUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.externalApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    return response.json();
  }
}
```

## 配置管理

**文件位置**: `server/config/index.ts`

```typescript
import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  apiPrefix: '/api',
  apiVersion: 'v1',
  // Add more config as needed
};
```

**环境变量**: `.env` 文件

```bash
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
LOG_LEVEL=debug
EXTERNAL_API_URL=https://api.example.com
EXTERNAL_API_KEY=your-api-key
```

## 错误处理

所有错误通过全局错误处理中间件处理：

```typescript
// 在控制器中
try {
  // Your code
} catch (error) {
  next(error); // 传递给错误处理中间件
}
```

## 最佳实践

1. **三层架构**：Routes → Controllers → Services
2. **类型安全**：使用 TypeScript 定义所有类型
3. **错误处理**：使用 try-catch 和 next(error)
4. **日志记录**：关键操作记录日志
5. **参数验证**：在 Controller 层验证参数
6. **业务逻辑**：放在 Service 层
7. **响应统一**：使用 response 助手函数
8. **异步处理**：使用 async/await

## 开发流程

### 接收需求后：

1. **设计 API**
   - 确定 RESTful 端点
   - 定义请求/响应格式
   - 设计数据结构

2. **定义类型**
   - 在 `server/types/` 中定义 DTO
   - 定义业务实体类型

3. **实现 Service**
   - 创建 service 文件
   - 实现业务逻辑
   - 处理数据转换

4. **实现 Controller**
   - 创建 controller 文件
   - 处理请求参数
   - 调用 service
   - 返回响应

5. **配置路由**
   - 创建 routes 文件
   - 定义 API 端点
   - 注册到主路由

6. **测试验证**
   - 使用 Postman/curl 测试
   - 验证响应格式
   - 检查错误处理

## 示例任务

**需求**：创建商品管理 API

**步骤**：

1. 定义类型 (`server/types/product.ts`)
2. 实现服务 (`server/services/product.service.ts`)
3. 实现控制器 (`server/controllers/product.controller.ts`)
4. 配置路由 (`server/routes/product.routes.ts`)
5. 注册路由 (`server/routes/index.ts`)

你专注于 BFF 层开发，为前端提供优化的 API 接口！
