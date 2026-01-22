# SQLite 数据库使用指南

本项目已成功将模拟数据库迁移到 SQLite，提供了更强大的数据持久化和查询功能。

## 📁 数据库结构

### 表结构

#### 1. 用户表 (users)
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

#### 2. 文章表 (posts)
```sql
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content TEXT,
  author_id INTEGER,
  author_name TEXT NOT NULL,
  status TEXT DEFAULT 'published',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE SET NULL
)
```

#### 3. 标签表 (tags)
```sql
CREATE TABLE tags (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

#### 4. 文章标签关联表 (post_tags)
```sql
CREATE TABLE post_tags (
  post_id INTEGER,
  tag_id INTEGER,
  PRIMARY KEY (post_id, tag_id),
  FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags (id) ON DELETE CASCADE
)
```

## 🚀 API 端点

### 用户相关 API

#### 获取所有用户
```http
GET /api/users
```

#### 创建用户
```http
POST /api/users
Content-Type: application/json

{
  "name": "用户名",
  "email": "user@example.com",
  "role": "user"
}
```

#### 获取单个用户
```http
GET /api/users/{id}
```

#### 更新用户
```http
PUT /api/users/{id}
Content-Type: application/json

{
  "name": "新用户名",
  "email": "newemail@example.com",
  "role": "admin"
}
```

#### 删除用户
```http
DELETE /api/users/{id}
```

### 文章相关 API

#### 获取文章列表（支持分页和过滤）
```http
GET /api/posts?page=1&limit=10&tag=React&author=张三&status=published
```

#### 创建文章
```http
POST /api/posts
Content-Type: application/json

{
  "title": "文章标题",
  "content": "文章内容",
  "author_id": 1,
  "author_name": "作者名",
  "status": "published",
  "tags": ["React", "Next.js"]
}
```

#### 获取单个文章
```http
GET /api/posts/{id}
```

#### 更新文章
```http
PUT /api/posts/{id}
Content-Type: application/json

{
  "title": "新标题",
  "content": "新内容",
  "tags": ["新标签"]
}
```

#### 删除文章
```http
DELETE /api/posts/{id}
```

### 其他 API

#### 获取所有标签
```http
GET /api/tags
```

#### 获取统计信息
```http
GET /api/stats
```

## 🛠️ 数据库操作函数

### 用户操作 (`src/lib/users.ts`)

```typescript
import { getAllUsers, createUser, getUserById, updateUser, deleteUser } from '@/lib/users'

// 获取所有用户
const users = getAllUsers()

// 创建用户
const newUser = createUser({
  name: '张三',
  email: 'zhangsan@example.com',
  role: 'admin'
})

// 根据ID获取用户
const user = getUserById(1)

// 更新用户
const updatedUser = updateUser(1, {
  name: '新名字',
  email: 'newemail@example.com'
})

// 删除用户
const success = deleteUser(1)
```

### 文章操作 (`src/lib/posts.ts`)

```typescript
import { getPosts, createPost, getPostById, updatePost, deletePost } from '@/lib/posts'

// 获取文章列表（带分页和过滤）
const result = getPosts({
  page: 1,
  limit: 10,
  tag: 'React',
  author: '张三',
  status: 'published'
})

// 创建文章
const newPost = createPost({
  title: '新文章',
  content: '文章内容',
  author_name: '作者',
  tags: ['React', 'Next.js']
})

// 根据ID获取文章
const post = getPostById(1)

// 更新文章
const updatedPost = updatePost(1, {
  title: '新标题',
  tags: ['新标签']
})

// 删除文章
const success = deletePost(1)
```

## 📊 数据库文件

- **位置**: `database.sqlite` (项目根目录)
- **类型**: SQLite 3 数据库文件
- **自动初始化**: 首次运行时自动创建表和插入初始数据

## 🧪 测试脚本

项目包含一个测试脚本 `test-db.js`，用于验证数据库功能：

```bash
# 运行数据库测试
node test-db.js
```

测试脚本会：
- 初始化数据库表结构
- 插入初始测试数据
- 验证所有表的数据
- 测试关联查询
- 显示统计信息

### 测试脚本功能

1. **数据库初始化**: 创建所有必要的表和索引
2. **数据插入**: 插入用户、文章、标签等测试数据
3. **功能验证**: 测试 CRUD 操作和关联查询
4. **统计报告**: 显示用户和文章的统计信息

## 🔧 使用 Navicat 管理

1. 打开 Navicat
2. 创建新的 SQLite 连接
3. 选择 `database.sqlite` 文件
4. 开始管理数据

### 常用查询示例

```sql
-- 查看所有用户
SELECT * FROM users;

-- 查看用户及其文章数量
SELECT 
  u.name,
  u.email,
  COUNT(p.id) as post_count
FROM users u
LEFT JOIN posts p ON u.id = p.author_id
GROUP BY u.id, u.name, u.email;

-- 查看文章及其标签
SELECT 
  p.title,
  p.author_name,
  GROUP_CONCAT(t.name) as tags
FROM posts p
LEFT JOIN post_tags pt ON p.id = pt.post_id
LEFT JOIN tags t ON pt.tag_id = t.id
GROUP BY p.id, p.title, p.author_name;

-- 按标签统计文章数量
SELECT 
  t.name,
  COUNT(pt.post_id) as post_count
FROM tags t
LEFT JOIN post_tags pt ON t.id = pt.tag_id
GROUP BY t.id, t.name
ORDER BY post_count DESC;
```

## 🚀 部署注意事项

1. **数据库文件**: 确保 `database.sqlite` 文件被包含在部署中
2. **权限**: 确保应用有读写数据库文件的权限
3. **备份**: 定期备份数据库文件
4. **环境变量**: 可以通过环境变量配置数据库路径

## 🔍 故障排除

### 常见问题

1. **数据库文件不存在**
   - 确保应用有创建文件的权限
   - 检查数据库初始化代码是否执行

2. **权限错误**
   - 检查文件系统权限
   - 确保应用有读写权限

3. **外键约束错误**
   - 检查数据完整性
   - 确保关联数据存在

### 调试技巧

```typescript
// 在代码中添加调试信息
console.log('数据库路径:', dbPath)
console.log('用户数量:', users.length)
console.log('文章数量:', posts.length)
```

## 📈 性能优化

1. **索引**: 已为常用查询字段创建索引
2. **连接池**: SQLite 是单文件数据库，无需连接池
3. **查询优化**: 使用参数化查询防止 SQL 注入
4. **事务**: 使用事务处理复杂操作

## 🔄 数据迁移

如果需要从其他数据库迁移数据，可以：

1. 导出数据为 SQL 格式
2. 修改 SQL 语句以匹配当前表结构
3. 使用 SQLite 命令行工具导入数据

```bash
# 导入 SQL 文件
sqlite3 database.sqlite < data.sql
```

## 📚 相关资源

- [SQLite 官方文档](https://www.sqlite.org/docs.html)
- [better-sqlite3 文档](https://github.com/WiseLibs/better-sqlite3)
- [Next.js API Routes 文档](https://nextjs.org/docs/api-routes/introduction)
