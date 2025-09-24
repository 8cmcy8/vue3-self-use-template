# ZeYang 的 Vue3 项目模板

这是一个基于 Vue 3 + TypeScript + Vite + Tailwind CSS 的现代化前端项目模板，集成了 Pinia 状态管理、Vue Router 路由管理以及 ESLint + Prettier 代码规范工具。

## ✨ 特性

- ⚡️ [Vue 3](https://vuejs.org/) - 渐进式 JavaScript 框架
- 📦 [Vite](https://vitejs.dev/) - 下一代前端构建工具
- 🔧 [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集，提供静态类型检查
- 🎨 [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- 🗃️ [Pinia](https://pinia.vuejs.org/) - Vue 官方推荐的状态管理库
- 🛣️ [Vue Router](https://router.vuejs.org/) - Vue.js 官方路由
- 📏 [ESLint](https://eslint.org/) - JavaScript 代码检查工具
- 💄 [Prettier](https://prettier.io/) - 代码格式化工具

## 📋 环境要求

- Node.js ^20.19.0 || >=22.12.0
- pnpm (推荐) 或 npm

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发环境

```bash
pnpm dev
```

启动开发服务器，访问 [http://localhost:5173](http://localhost:5173) 查看应用。

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

### 代码检查

```bash
pnpm lint
```

### 代码格式化

```bash
pnpm format
```

### 类型检查

```bash
pnpm type-check
```

## 📁 项目结构

```
src/
├── assets/         # 静态资源
├── components/     # 公共组件
├── layouts/        # 布局组件
├── router/         # 路由配置
├── stores/         # Pinia 状态管理
├── views/          # 页面组件
├── App.vue         # 根组件
└── main.ts         # 应用入口
```

## 📄 许可证

[MIT](LICENSE)
