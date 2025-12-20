# Node Music - 音乐应用后端服务

这是一个基于 Node.js + Express + TypeScript 开发的音乐应用后端服务，提供完整的音乐数据 API 和业务逻辑支持。

## 📁 项目结构

```
node_music/
│   ├── src/
│   │   ├── app.ts                   # Express 应用配置
│   │   ├── server.ts                # 服务器启动文件
│   │   ├── routes/                  # 路由配置
│   │   │   ├── index.ts             # 路由入口
│   │   │   └── modules/             # 功能模块路由
│   │   │       ├── recommend.ts     # 推荐相关路由
│   │   │       ├── ranking.ts       # 排行榜相关路由
│   │   │       └── songs.ts         # 歌曲相关路由
│   │   ├── middlewares/             # 中间件
│   │   │   ├── error-handlers.ts    # 错误处理中间件
│   │   │   └── ...                  # 其他中间件
│   │   ├── mock/                    # Mock 数据
│   │   │   └── banners.json         # 轮播图数据
│   │   ├── types/                   # TypeScript 类型定义
│   │   ├── utils/                   # 工具函数
│   │   └── views/                   # 视图文件
├── dist/                        # 编译输出目录
├── package.json                 # 项目配置
└── tsconfig.json               # TypeScript 配置
```

## 🚀 技术栈

### 核心技术
- **Node.js** - JavaScript 运行时
- **Express.js 4.18.2** - Web 应用框架
- **TypeScript 5.0.4** - 类型安全的 JavaScript

### 开发工具
- **ts-node 10.9.2** - TypeScript 运行时编译
- **ts-node-dev 2.0.0** - 开发时自动重启
- **nodemon 3.1.11** - 文件变化监控
- **Mock.js 1.1.0** - Mock 数据生成

### 中间件和工具
- **Morgan 1.10.0** - HTTP 请求日志
- **Cookie-parser 1.4.6** - Cookie 解析
- **CORS 2.8.5** - 跨域资源共享
- **HTTP-errors 2.0.0** - HTTP 错误处理
- **dotenv 16.0.3** - 环境变量管理

## 🛠️ 安装与运行

### 环境要求
- Node.js >= 16
- pnpm >= 8

### 安装依赖
```bash
pnpm install
```

### 环境配置
创建 `.env` 文件并配置以下变量：
```env
PORT=8080
NODE_ENV=development
```

### 开发模式
```bash
pnpm dev
```
服务将在 `http://localhost:8080` 启动

### 构建项目
```bash
pnpm build
```

### 生产模式运行
```bash
pnpm start
```

## 📡 API 接口

### 基础配置
- **基础路径**: `http://localhost:8080`
- **CORS 配置**: 允许 `http://localhost:3000` 访问
- **响应格式**: 统一的 JSON 格式

### 推荐模块 API

#### 获取轮播图数据
```http
GET /banners
```
**返回**: 轮播图数据列表，包含图片、标题等信息

#### 获取热门推荐歌单
```http
GET /hot-recommend
```
**返回**: 热门推荐歌单列表

### 排行榜模块 API

#### 获取全部榜单类型
```http
GET /all-ranking-types
```
**返回**: 所有排行榜类型列表

#### 获取排行榜详情
```http
GET /ranking?id={rankingId}
```
**参数**:
- `rankingId`: 排行榜 ID

### 歌曲模块 API

#### 获取歌曲列表
```http
GET /songs?id={categoryId}
```
**参数**:
- `categoryId`: 分类 ID

**返回**: 指定分类的歌曲列表

##  配置说明

### TypeScript 配置
- 严格模式启用
- 路径别名支持 (`@/` 指向 `src/`)
- 目标编译版本 ES2020

### Express 配置
- JSON 请求体解析
- URL 编码请求体解析
- Cookie 解析支持
- 静态文件服务
- 错误处理中间件

### 开发配置
- 热重载支持
- 自动重启服务
- 详细的错误日志
- 开发友好的错误信息

## 🎯 核心功能

### Mock 数据系统
- 使用 Mock.js 生成模拟数据
- 支持中文数据生成
- 可配置的数据结构
- 开发阶段数据模拟

### 错误处理
- 统一的错误处理机制
- 自定义错误类型
- 详细的错误日志
- 友好的错误响应

## 🚀 部署

### 环境准备
1. 安装 Node.js 运行环境
2. 设置环境变量
3. 安装项目依赖

### 部署方式

#### Docker 部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 8080
CMD ["node", "dist/server.js"]
```

#### PM2 部署
```bash
pm2 start dist/server.js --name music-api
pm2 save
pm2 startup
```

### 生产环境配置
- 设置 NODE_ENV=production
- 启用日志记录
- 设置反向代理

## 🧪 测试

### API 测试
推荐使用以下工具进行 API 测试：
- Postman
- Insomnia
- curl 命令

### 测试用例
```bash
# 测试轮播图接口
curl http://localhost:8080/banners

# 测试热门推荐
curl http://localhost:8080/hot-recommend

# 测试排行榜
curl http://localhost:8080/all-ranking-types
```

## 📊 性能优化

### 应用优化
- 响应压缩
- 静态资源缓存
- API 响应时间监控
- 内存使用优化

## 🤝 贡献指南

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 开发规范
- 使用 TypeScript 进行类型安全开发
- 遵循 ESLint 代码规范
- 编写清晰的注释和文档
- 保持代码的一致性和可读性

## 📄 许可证

本项目采用 ISC 许可证。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发起 Discussion
- 邮件联系

---

**注意**: 本项目是音乐应用的后端服务，需要配合前端项目 `web_app_react` 一起使用。
