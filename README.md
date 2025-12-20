# My Monorepo 音乐项目

这是一个基于 Monorepo 架构的音乐应用项目，包含前端 React 应用和后端 Node.js 服务。

## 📁 项目结构

```
my-monorepo/
├── apps/                          # 应用目录
│   ├── web_app_react/            # React 前端应用
│   └── node_music/               # Node.js 后端服务
├── packages/                      # 共享包目录（目前为空）
├── .eslintrc.js                   # ESLint 配置
├── .prettierrc.js                 # Prettier 配置
├── turbo.json                     # Turbo 构建配置
├── pnpm-workspace.yaml           # pnpm 工作空间配置
└── package.json                   # 根项目配置
```

## 🚀 技术栈

### 前端 (web_app_react)
- **框架**: React 19.2.0 + TypeScript
- **状态管理**: Redux Toolkit
- **路由**: React Router DOM
- **UI 组件库**: Ant Design
- **样式**: Styled Components + Less
- **构建工具**: Create React App + CRACO
- **HTTP 客户端**: Axios

### 后端 (node_music)
- **运行时**: Node.js + TypeScript
- **框架**: Express.js
- **数据库**: MongoDB + Mongoose
- **开发工具**: ts-node-dev

### 开发工具
- **包管理器**: pnpm
- **构建系统**: Turbo
- **代码规范**: ESLint + Prettier
- **工作空间**: pnpm workspace

## �️ 安装与运行

### 环境要求
- Node.js >= 16
- pnpm >= 8

### 安装依赖
```bash
pnpm install
```

### 开发模式运行
```bash
# 启动前端应用
pnpm start

# 或者分别启动各个服务
cd apps/web_app_react && pnpm start  # 前端开发服务器
cd apps/node_music && pnpm dev       # 后端开发服务器
```

### 构建项目
```bash
pnpm build
```

### 预览构建结果
```bash
pnpm preview
```

## � 可用脚本

在根目录下可用的 npm 脚本：

- `pnpm start` - 并行启动前端应用
- `pnpm build` - 并行构建前端应用
- `pnpm preview` - 预览构建结果
- `pnpm lint` - 代码规范检查
- `pnpm format` - 代码格式化

## 🎵 项目功能

这是一个音乐相关的应用，包含以下主要功能模块：

### 前端功能
- **发现页面**: 音乐发现和浏览
  - 歌曲分类浏览
  - 排行榜查看
  - 音乐推荐
- **用户界面**: 基于 Ant Design 的现代化界面
- **响应式设计**: 支持多种设备尺寸

### 后端功能
- **API 服务**: RESTful API 接口
- **数据管理**: MongoDB 数据存储
- **排行榜服务**: 音乐排行榜数据接口

## �️ 架构设计

### Monorepo 优势
- **代码共享**: 便于在多个应用间共享代码和配置
- **统一管理**: 统一的依赖管理和版本控制
- **构建优化**: Turbo 提供高效的构建和缓存
- **开发体验**: 统一的开发工具和配置

### 目录结构说明
- `apps/`: 独立的应用程序
- `packages/`: 可共享的包和工具库
- 各应用独立管理自己的依赖和配置

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 ISC 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发起 Discussion

---

**注意**: 本项目使用 pnpm 作为包管理器，请确保使用 pnpm 而非 npm 或 yarn 来管理依赖。
