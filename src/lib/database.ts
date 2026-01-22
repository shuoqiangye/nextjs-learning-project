import Database from 'better-sqlite3'
import path from 'path'

// 数据库文件路径
const dbPath = path.join(process.cwd(), 'database.sqlite')

// 创建数据库连接
const db = new Database(dbPath)

// 启用外键约束
db.pragma('foreign_keys = ON')

// 创建表结构
function initDatabase() {
  // 创建用户表
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // 创建文章表
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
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
  `)

  // 创建标签表
  db.exec(`
    CREATE TABLE IF NOT EXISTS tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // 创建文章标签关联表
  db.exec(`
    CREATE TABLE IF NOT EXISTS post_tags (
      post_id INTEGER,
      tag_id INTEGER,
      PRIMARY KEY (post_id, tag_id),
      FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE,
      FOREIGN KEY (tag_id) REFERENCES tags (id) ON DELETE CASCADE
    )
  `)

  // 创建索引
  db.exec('CREATE INDEX IF NOT EXISTS idx_users_email ON users (email)')
  db.exec('CREATE INDEX IF NOT EXISTS idx_posts_author ON posts (author_id)')
  db.exec('CREATE INDEX IF NOT EXISTS idx_posts_status ON posts (status)')
  db.exec('CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts (created_at)')
  db.exec('CREATE INDEX IF NOT EXISTS idx_tags_name ON tags (name)')
}

// 初始化数据库
initDatabase()

// 插入初始数据
function seedDatabase() {
  // 检查是否已有数据
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number }
  
  if (userCount.count === 0) {
    // 插入初始用户数据
    const insertUser = db.prepare(`
      INSERT INTO users (name, email, role) 
      VALUES (?, ?, ?)
    `)
    
    const users = [
      ['张三', 'zhangsan@example.com', 'admin'],
      ['李四', 'lisi@example.com', 'user'],
      ['王五', 'wangwu@example.com', 'user'],
      ['赵六', 'zhaoliu@example.com', 'moderator']
    ]
    
    users.forEach(([name, email, role]) => {
      insertUser.run(name, email, role)
    })

    // 插入初始标签数据
    const insertTag = db.prepare('INSERT INTO tags (name) VALUES (?)')
    const tags = [
      'Next.js', 'React', 'JavaScript', 'TypeScript', 
      'Server Components', '性能优化', '开发工具'
    ]
    
    tags.forEach(tag => {
      insertTag.run(tag)
    })

    // 插入初始文章数据
    const insertPost = db.prepare(`
      INSERT INTO posts (title, content, author_id, author_name, status) 
      VALUES (?, ?, ?, ?, ?)
    `)
    
    const posts = [
      [
        'Next.js 13 新特性介绍',
        'Next.js 13 引入了许多令人兴奋的新特性，包括App Router、Server Components等。这些新特性让开发者能够构建更快速、更高效的Web应用。',
        1,
        '张三',
        'published'
      ],
      [
        'React Server Components 深度解析',
        'Server Components是React 18的重要特性，它允许组件在服务端渲染，提升性能。本文将深入解析Server Components的工作原理和使用方法。',
        2,
        '李四',
        'published'
      ],
      [
        'TypeScript 最佳实践',
        'TypeScript为JavaScript添加了类型系统，让代码更加安全和可维护。本文将介绍TypeScript的最佳实践和常见模式。',
        3,
        '王五',
        'published'
      ]
    ]
    
    posts.forEach(([title, content, authorId, authorName, status]) => {
      insertPost.run(title, content, authorId, authorName, status)
    })

    // 为文章添加标签
    const insertPostTag = db.prepare(`
      INSERT INTO post_tags (post_id, tag_id) 
      VALUES (?, (SELECT id FROM tags WHERE name = ?))
    `)
    
    const postTags = [
      [1, 'Next.js'], [1, 'React'], [1, 'JavaScript'],
      [2, 'React'], [2, 'Server Components'], [2, '性能优化'],
      [3, 'TypeScript'], [3, 'JavaScript'], [3, '开发工具']
    ]
    
    postTags.forEach(([postId, tagName]) => {
      insertPostTag.run(postId, tagName)
    })
  }
}

// 执行数据初始化
seedDatabase()

export default db




