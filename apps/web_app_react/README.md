# Web App React - 音乐应用前端

这是一个基于 React 19 和 TypeScript 开发的现代化音乐应用前端项目，提供丰富的音乐发现、播放和管理功能。

## 📁 项目结构

```
web_app_react/
├── public/                     # 静态资源
├── src/
│   ├── assets/                 # 资源文件
│   │   ├── data/               # 静态数据文件
│   │   │   └── songs/         # 音乐相关数据
│   │   └── images/            # 图片资源
│   ├── components/             # 通用组件
│   ├── router/                 # 路由配置
│   ├── services/               # API 服务
│   ├── stores/                 # Redux 状态管理
│   ├── types/                  # TypeScript 类型定义
│   ├── utils/                  # 工具函数
│   ├── views/                  # 页面组件
│   │   ├── discover/           # 发现页面
│   │   │   ├── c-views/        # 发现页子页面
│   │   │   │   ├── recommend/  # 推荐页面
│   │   │   │   ├── songs/      # 歌曲页面
│   │   │   │   └── ranking/    # 排行榜页面
│   │   ├── focus/              # 关注页面
│   │   ├── mine/               # 我的页面
│   │   └── download/           # 下载页面
│   ├── App.tsx                 # 根组件
│   └── index.tsx               # 入口文件
├── package.json                # 项目配置
└── craco.config.js             # CRACO 配置
```

## 🚀 技术栈

### 核心技术
- **React 19.2.0** - 前端框架
- **TypeScript 4.9.5** - 类型安全的 JavaScript
- **React Router DOM 7.9.5** - 客户端路由
- **Redux Toolkit 2.10.1** - 状态管理
- **React Redux 9.2.0** - React Redux 绑定

### UI 框架
- **Ant Design 5.28.1** - UI 组件库
- **@ant-design/icons 5.6.1** - 图标库
- **Styled Components 6.1.19** - CSS-in-JS 样式方案

### 开发工具
- **Create React App 5.0.1** - React 脚手架
- **CRACO 7.0.0-alpha.9** - Create React App 配置覆盖
- **ESLint + Prettier** - 代码规范和格式化
- **PostCSS-pxtorem** - 移动端适配

### 其他依赖
- **Axios 1.13.2** - HTTP 客户端
- **Classnames 2.5.1** - CSS 类名工具
- **Emoji Mart 5.6.0** - 表情选择器

## 🛠️ 安装与运行

### 环境要求
- Node.js >= 16
- pnpm >= 8

### 安装依赖
```bash
pnpm install
```

### 开发模式
```bash
pnpm start
```
应用将在 `http://localhost:3000` 启动

### 构建生产版本
```bash
pnpm build
```

### 运行测试
```bash
pnpm test
```

### 代码格式化
```bash
pnpm prettier
```

## 📱 功能模块

### 发现页面 (Discover)
音乐发现和浏览的主要入口

#### 推荐页面 (Recommend)
- 个性化音乐推荐
- 热门歌单推荐
- 新歌速递

#### 歌曲页面 (Songs)
- **分类浏览**: 支持多种音乐分类
  - 语种分类：华语、欧美、日语、韩语、粤语
  - 风格分类：流行、摇滚、民谣、电子、舞曲等
  - 场景分类：清晨、夜晚、学习、工作、运动等
  - 情感分类：怀旧、清新、浪漫、伤感、治愈等
  - 主题分类：综艺、影视原声、ACG、游戏等

#### 排行榜页面 (Ranking)
- 各类音乐排行榜
- 榜单详情查看
- 实时数据更新

### 个人中心 (Mine)
- 用户信息管理
- 个人音乐收藏
- 播放历史记录

### 关注页面 (Focus)
- 关注的歌手和用户
- 动态消息推送

### 下载页面 (Download)
- 音乐下载管理
- 离线播放功能

## 🎨 UI 特性

### 响应式设计
- 支持桌面端和移动端
- 自适应布局
- 触摸友好的交互

### 主题系统
- 基于 Ant Design 的设计语言
- 可定制的主题色彩
- 暗色/亮色模式支持

### 组件化开发
- 高度模块化的组件架构
- 可复用的 UI 组件
- 统一的设计规范

## 🔧 配置说明

### CRACO 配置
项目使用 CRACO 进行自定义配置：
- 路径别名配置 (`@/` 指向 `src/`)
- Less 样式支持
- PostCSS-pxtorem 移动端适配

### 环境变量
支持 `.env` 文件配置环境变量：
- API 接口地址
- 其他配置项

## 📊 状态管理

使用 Redux Toolkit 进行状态管理：
- **Store 结构**: 模块化的状态设计
- **异步处理**: Redux Thunk 处理异步操作
- **类型安全**: 完整的 TypeScript 类型支持

## 🌐 API 集成

### HTTP 客户端
基于 Axios 封装的 HTTP 服务：
- 请求/响应拦截器
- 统一的错误处理
- 自动 token 管理

### 接口模块
- 推荐数据接口
- 排行榜数据接口
- 歌曲分类接口
- 用户相关接口

## 🎯 开发规范

### 代码风格
- 使用 ESLint + Prettier 统一代码风格
- TypeScript 严格模式
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case

### 目录规范
- 页面组件放在 `views/` 目录
- 通用组件放在 `components/` 目录
- 工具函数放在 `utils/` 目录
- 类型定义放在 `types/` 目录

### Git 提交规范
- feat: 新功能
- fix: 修复 bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建过程或辅助工具的变动

## 🚀 部署

### 构建优化
- 代码分割和懒加载
- 资源压缩和优化
- 缓存策略配置

### 部署方式
支持多种部署方式：
- 静态文件部署
- Docker 容器部署
- CDN 加速部署

## 🤝 贡献指南

1. Fork 本项目
2. 创建功能分支
3. 提交代码更改
4. 推送到分支
5. 创建 Pull Request

## 📄 许可证

本项目采用 ISC 许可证。

## 📞 联系方式

如有问题或建议，请通过 Issue 或 Discussion 联系我们。

---

**注意**: 本项目是音乐应用的前端部分，需要配合后端服务 `node_music` 一起使用。
