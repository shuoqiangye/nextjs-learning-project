# 数据库重置指南

## 为什么重启项目后没有重新初始化？

### 原因说明

项目中的初始化函数有**数据检查机制**，只在表为空时才插入初始数据：

```typescript
// database.ts
function seedDatabase() {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get()
  
  if (userCount.count === 0) {  // ← 只有当表为空时才插入
    // 插入初始数据...
  }
}
```

这意味着：
- ✅ **首次运行**：数据库文件不存在或表为空 → 自动初始化
- ❌ **重启后**：数据库文件存在且表中有数据 → **不会重新初始化**

这是**设计上的保护机制**，避免每次重启都重复插入数据。

---

## 强制重新初始化的方法

### 方法 1：使用 npm 脚本（推荐）

```bash
npm run reset-db
```

这会删除数据库文件，重启服务器后会自动重新初始化。

### 方法 2：手动删除数据库文件

```bash
rm database.sqlite
# 然后重启服务器
npm run dev
```

### 方法 3：使用 API 端点

```bash
# 重置数据库（需要确认参数）
curl -X POST "http://localhost:3000/api/reset?confirm=true"
```

或者在浏览器中访问：
```
POST http://localhost:3000/api/reset?confirm=true
```

### 方法 4：使用重置函数（编程方式）

```typescript
import { resetDatabase } from '@/lib/reset-database'

// 在代码中调用
resetDatabase()
```

---

## 详细说明

### 初始化检查逻辑

#### `database.ts` - 主数据库初始化
```typescript
function seedDatabase() {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get()
  
  if (userCount.count === 0) {  // ← 检查用户表是否为空
    // 插入初始数据
  }
}
```

#### `todos.ts` - 待办事项初始化
```typescript
function seedTodos() {
  const todoCount = db.prepare('SELECT COUNT(*) as count FROM todos').get()
  
  if (todoCount.count === 0) {  // ← 检查待办事项表是否为空
    // 插入初始数据
  }
}
```

### 初始化时机

1. **首次导入模块时**：当任何文件导入 `@/lib/database` 或 `@/lib/todos` 时
2. **服务器启动时**：API 路由被加载时
3. **首次访问 API 时**：如果模块还没被加载

### 为什么需要检查？

- ✅ 避免重复插入数据
- ✅ 保护已有数据不被覆盖
- ✅ 支持数据持久化

---

## 重置后的效果

重置数据库后，会重新创建：

1. **表结构**：
   - `users` - 用户表
   - `posts` - 文章表
   - `tags` - 标签表
   - `post_tags` - 文章标签关联表
   - `todos` - 待办事项表

2. **初始数据**：
   - 4 个示例用户
   - 7 个标签
   - 3 篇文章
   - 4 个待办事项

---

## 注意事项

⚠️ **警告**：重置数据库会**永久删除所有数据**！

- 开发环境：可以随时重置
- 生产环境：**不要使用重置功能**，除非确实需要

---

## 相关文件

- `src/lib/database.ts` - 数据库初始化和主表结构
- `src/lib/todos.ts` - 待办事项表初始化
- `src/lib/reset-database.ts` - 重置数据库函数
- `src/app/api/reset/route.ts` - 重置 API 端点
- `scripts/reset-db.sh` - 重置脚本
