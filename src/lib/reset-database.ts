import db from './database'

/**
 * 强制重置数据库（删除所有表并重新创建）
 * 警告：这会删除所有数据！
 */
export function resetDatabase() {
  try {
    // 删除所有表
    db.exec(`
      DROP TABLE IF EXISTS post_tags;
      DROP TABLE IF EXISTS posts;
      DROP TABLE IF EXISTS tags;
      DROP TABLE IF EXISTS todos;
      DROP TABLE IF EXISTS users;
    `)
    
    console.log('✅ 所有表已删除')
    
    // 重新创建表结构
    db.exec(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        role TEXT DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    db.exec(`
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
    `)

    db.exec(`
      CREATE TABLE tags (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    db.exec(`
      CREATE TABLE post_tags (
        post_id INTEGER,
        tag_id INTEGER,
        PRIMARY KEY (post_id, tag_id),
        FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE,
        FOREIGN KEY (tag_id) REFERENCES tags (id) ON DELETE CASCADE
      )
    `)

    db.exec(`
      CREATE TABLE todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        completed INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // 创建索引
    db.exec('CREATE INDEX idx_users_email ON users (email)')
    db.exec('CREATE INDEX idx_posts_author ON posts (author_id)')
    db.exec('CREATE INDEX idx_posts_status ON posts (status)')
    db.exec('CREATE INDEX idx_posts_created_at ON posts (created_at)')
    db.exec('CREATE INDEX idx_tags_name ON tags (name)')
    db.exec('CREATE INDEX idx_todos_completed ON todos (completed)')
    db.exec('CREATE INDEX idx_todos_created_at ON todos (created_at)')
    
    console.log('✅ 表结构已重新创建')
    
    // 插入初始数据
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

    const insertTag = db.prepare('INSERT INTO tags (name) VALUES (?)')
    const tags = [
      'Next.js', 'React', 'JavaScript', 'TypeScript', 
      'Server Components', '性能优化', '开发工具'
    ]
    
    tags.forEach(tag => {
      insertTag.run(tag)
    })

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

    const insertTodo = db.prepare(`
      INSERT INTO todos (text, completed) 
      VALUES (?, ?)
    `)
    
    const initialTodos = [
      ['学习 React 19 新特性', 0],
      ['完成 Next.js 项目', 0],
      ['阅读 TypeScript 文档', 1],
      ['优化代码性能', 0]
    ]
    
    initialTodos.forEach(([text, completed]) => {
      insertTodo.run(text, completed)
    })
    
    console.log('✅ 初始数据已插入')
    return true
  } catch (error) {
    console.error('❌ 重置数据库失败:', error)
    throw error
  }
}

