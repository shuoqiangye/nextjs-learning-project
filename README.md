# Next.js 学习项目

一个全面的Next.js学习项目，展示Next.js的各种特性和最佳实践。

## 快速开始

```bash
npm install
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 学习模块

- **路由系统** (`/routing`) - App Router 和文件系统路由
- **Server Components** (`/server-components`) - 服务端组件
- **API Routes** (`/api-examples`) - 后端API开发
- **数据获取** (`/data-fetching`) - SSR, SSG, ISR
- **样式系统** (`/styling`) - Tailwind CSS
- **国际化** (`/i18n`) - 多语言支持
- **用户认证** (`/auth`) - 身份验证
- **表单处理** (`/forms`) - 表单和验证

## 技术栈

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form + Zod
- SQLite (better-sqlite3)
- Lucide React (图标)

## 项目结构

```
src/
├── app/                    # App Router
│   ├── routing/           # 路由学习
│   ├── server-components/ # Server Components
│   ├── api-examples/      # API Routes
│   ├── data-fetching/     # 数据获取策略
│   ├── styling/           # 样式系统
│   ├── i18n/              # 国际化
│   ├── auth/              # 用户认证
│   ├── forms/             # 表单处理
│   └── api/               # API 端点
│       ├── users/         # 用户 API
│       ├── posts/         # 文章 API
│       ├── tags/          # 标签 API
│       └── stats/         # 统计 API
├── components/            # 共享组件
└── lib/                   # 工具函数
    ├── database.ts        # SQLite 数据库配置
    ├── users.ts           # 用户数据操作
    └── posts.ts           # 文章数据操作
```

## 学习指南

详细的学习指南请查看 `LEARNING_GUIDE.md` 文件。

## 数据库

本项目使用 SQLite 作为数据库，提供了完整的数据持久化功能。

- **数据库文件**: `database.sqlite` (项目根目录)
- **自动初始化**: 首次运行时自动创建表和插入初始数据
- **API 支持**: 完整的 CRUD 操作 API
- **管理工具**: 支持 Navicat 等数据库管理工具

详细的 SQLite 使用指南请查看 `SQLITE_GUIDE.md` 文件。

## 缓存策略

本项目详细展示了 Next.js 的数据获取缓存策略，包括HTTP请求行为分析：

- **no-store**: 每次都发起新的HTTP请求
- **force-cache**: 首次请求后，后续从缓存返回
- **revalidate**: 智能缓存，定时重新请求
- **tags/paths**: 高级缓存管理策略

详细的缓存策略指南请查看 `CACHE_STRATEGIES.md` 文件。

## 缓存层架构

本项目详细展示了HTTP请求中的各种缓存层：

- **浏览器缓存**: 用户本地缓存，响应时间~1ms
- **CDN缓存**: 全球边缘节点缓存，响应时间~10-50ms  
- **Next.js缓存**: 应用服务器缓存，响应时间~1-10ms
- **数据库缓存**: 数据库查询缓存，响应时间~1-5ms

详细的缓存层架构指南请查看 `CACHE_LAYERS.md` 文件。

## CDN（内容分发网络）

本项目详细介绍了CDN的工作原理和配置：

- **基本概念**: 全球分布式缓存网络
- **架构组成**: 边缘节点、源服务器、负载均衡器
- **性能优势**: 降低延迟、提升可用性、节省成本
- **配置示例**: Next.js + Vercel CDN、API响应CDN、边缘计算
- **主流服务商**: Cloudflare、AWS CloudFront、Vercel Edge

详细的CDN指南请查看 `CDN_GUIDE.md` 文件。

## 部署

推荐使用 Vercel 部署：

```bash
npm install -g vercel
vercel
```

## 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [React 官方文档](https://react.dev)
- [TypeScript 文档](https://www.typescriptlang.org/docs)
