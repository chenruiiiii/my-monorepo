// 根目录 .eslintrc.js
module.exports = {
  root: true, // 关键！标记这是根配置，子项目不会覆盖
  extends: [
    // 1. 基础框架规则（按需选，比如 React/Vue）
    "plugin:react/recommended", // 若用 React
    "plugin:vue/vue3-recommended", // 若用 Vue3
    // 2. Prettier 集成（必须！替代子项目原有的 "prettier" 扩展）
    "plugin:prettier/recommended"
  ],
  parser: "@typescript-eslint/parser", // TS 项目必填，解析 TS 语法
  parserOptions: {
    ecmaVersion: 2020,       // 支持 ES2020 语法
    sourceType: 'module',
    ecmaFeatures: { jsx: true }, // 启用 JSX 解析
    // 关键：指定 JSX 运行时为 automatic（React 17+ 新转换）
    jsxRuntime: 'automatic',
  },
  plugins: ["@typescript-eslint", "prettier", "react", { runtime: "automatic" }], // 注册插件
  rules: {
    // 全局通用规则（按需加，比如禁止 console）
    "no-console": "warn",
    "no-debugger": "warn",
    // 启用 Prettier 规则（报错级别：error/warn）
    "prettier/prettier": "error"
  },
  // 新增 settings 配置：指定 React 版本
  settings: {
    react: {
      version: "19.2.0", // 让插件自动检测项目中的 React 版本（优先推荐）
      // 或手动指定具体版本（比如 "19.2.0"，从 package.json 中复制 react 依赖的版本）
      // version: "19.2.0"
    },
    // 显式指定 JSX 运行时为 automatic（关键！）
    jsxRuntime: "automatic",
  },
  // 针对不同文件类型的特殊规则（可选）
  overrides: [
    {
      files: ["*.ts", "*.tsx"], // TS 文件
      rules: {
        "@typescript-eslint/no-unused-vars": "warn" // 禁止未使用的变量
      }
    },
    {
      files: ["*.js", "*.jsx"], // JS 文件
      rules: {
        "react/prop-types": "off" // 关闭 React props 类型检查（若不用 TS）
      }
    }
  ]
};