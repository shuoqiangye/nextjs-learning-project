# Next.js 学习项目指南

## 📚 项目概述

这是一个全面的Next.js学习项目，通过实际示例展示Next.js的各种特性。

## 🚀 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:3000

## 📁 项目结构

```
src/
├── app/                    # App Router
│   ├── routing/           # 路由学习
│   ├── server-components/ # Server Components
│   ├── api-examples/      # API Routes
│   └── api/               # API 端点
├── components/            # 共享组件
└── lib/                   # 工具函数
```

## 🎯 学习模块

### 1. App Router 路由系统 (/routing)
- 文件系统路由
- 静态和动态路由
- 布局和嵌套路由
- 特殊文件

### 2. Server Components (/server-components)
- Server vs Client Components
- 服务端数据获取
- 性能优化

### 3. API Routes (/api-examples)
- 创建API端点
- HTTP方法处理
- 错误处理

### 4. 数据获取 (/data-fetching)
- SSR, SSG, ISR
- 缓存策略
- 重新验证

### 5. 样式系统 (/styling)
- Tailwind CSS
- CSS Modules
- 响应式设计

### 6. 国际化 (/i18n)
- 多语言支持
- 路由国际化

### 7. 用户认证 (/auth)
- 身份验证
- 权限控制

### 8. 表单处理 (/forms)
- 表单验证
- 状态管理

## 🛠️ 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form + Zod

## 📖 学习路径

### 初学者
1. 首页 → 路由系统 → Server Components
2. API Routes → 数据获取
3. 样式系统 → 表单处理

### 进阶
1. 国际化 → 用户认证
2. 性能优化 → 部署

## 🚀 部署

推荐使用 Vercel 部署：
```bash
npm install -g vercel
vercel
```

## 📚 资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [React 官方文档](https://react.dev)
- [TypeScript 文档](https://www.typescriptlang.org/docs)




