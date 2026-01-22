import db from './database'

export interface Post {
  id: number
  title: string
  content: string
  author_id: number | null
  author_name: string
  status: string
  created_at: string
  updated_at: string
  tags?: string[]
}

export interface CreatePostData {
  title: string
  content: string
  author_id?: number
  author_name: string
  status?: string
  tags?: string[]
}

export interface UpdatePostData {
  title?: string
  content?: string
  author_id?: number
  author_name?: string
  status?: string
  tags?: string[]
}

export interface PostFilters {
  page?: number
  limit?: number
  tag?: string
  author?: string
  status?: string
}

export interface PaginatedPosts {
  posts: Post[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// 获取所有文章（带分页和过滤）
export function getPosts(filters: PostFilters = {}): PaginatedPosts {
  const {
    page = 1,
    limit = 10,
    tag,
    author,
    status
  } = filters

  let whereConditions: string[] = []
  let params: any[] = []

  // 构建WHERE条件
  if (tag) {
    whereConditions.push(`
      p.id IN (
        SELECT pt.post_id 
        FROM post_tags pt 
        JOIN tags t ON pt.tag_id = t.id 
        WHERE t.name LIKE ?
      )
    `)
    params.push(`%${tag}%`)
  }

  if (author) {
    whereConditions.push('p.author_name LIKE ?')
    params.push(`%${author}%`)
  }

  if (status) {
    whereConditions.push('p.status = ?')
    params.push(status)
  }

  const whereClause = whereConditions.length > 0 
    ? `WHERE ${whereConditions.join(' AND ')}`
    : ''

  // 获取总数
  const countStmt = db.prepare(`
    SELECT COUNT(*) as total
    FROM posts p
    ${whereClause}
  `)
  const total = (countStmt.get(...params) as { total: number }).total

  // 获取分页数据
  const offset = (page - 1) * limit
  const stmt = db.prepare(`
    SELECT 
      p.id, p.title, p.content, p.author_id, p.author_name, 
      p.status, p.created_at, p.updated_at,
      GROUP_CONCAT(t.name) as tags
    FROM posts p
    LEFT JOIN post_tags pt ON p.id = pt.post_id
    LEFT JOIN tags t ON pt.tag_id = t.id
    ${whereClause}
    GROUP BY p.id, p.title, p.content, p.author_id, p.author_name, 
             p.status, p.created_at, p.updated_at
    ORDER BY p.created_at DESC
    LIMIT ? OFFSET ?
  `)
  
  const posts = stmt.all(...params, limit, offset) as (Post & { tags: string })[]
  
  // 处理标签数据
  const processedPosts = posts.map(post => ({
    ...post,
    tags: post.tags ? post.tags.split(',') : []
  }))

  return {
    posts: processedPosts,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  }
}

// 根据ID获取文章
export function getPostById(id: number): Post | null {
  const stmt = db.prepare(`
    SELECT 
      p.id, p.title, p.content, p.author_id, p.author_name, 
      p.status, p.created_at, p.updated_at,
      GROUP_CONCAT(t.name) as tags
    FROM posts p
    LEFT JOIN post_tags pt ON p.id = pt.post_id
    LEFT JOIN tags t ON pt.tag_id = t.id
    WHERE p.id = ?
    GROUP BY p.id, p.title, p.content, p.author_id, p.author_name, 
             p.status, p.created_at, p.updated_at
  `)
  
  const result = stmt.get(id) as (Post & { tags: string }) | null
  
  if (!result) {
    return null
  }
  
  return {
    ...result,
    tags: result.tags ? result.tags.split(',') : []
  }
}

// 创建文章
export function createPost(postData: CreatePostData): Post {
  const { title, content, author_id, author_name, status = 'published', tags = [] } = postData
  
  const transaction = db.transaction(() => {
    // 插入文章
    const stmt = db.prepare(`
      INSERT INTO posts (title, content, author_id, author_name, status) 
      VALUES (?, ?, ?, ?, ?)
    `)
    
    const result = stmt.run(title, content, author_id, author_name, status)
    const postId = result.lastInsertRowid as number
    
    // 处理标签
    if (tags.length > 0) {
      // 确保所有标签都存在
      const insertTag = db.prepare('INSERT OR IGNORE INTO tags (name) VALUES (?)')
      tags.forEach(tag => insertTag.run(tag))
      
      // 关联文章和标签
      const insertPostTag = db.prepare(`
        INSERT INTO post_tags (post_id, tag_id) 
        VALUES (?, (SELECT id FROM tags WHERE name = ?))
      `)
      tags.forEach(tag => insertPostTag.run(postId, tag))
    }
    
    return postId
  })
  
  const postId = transaction()
  return getPostById(postId)!
}

// 更新文章
export function updatePost(id: number, postData: UpdatePostData): Post | null {
  const { title, content, author_id, author_name, status, tags } = postData
  
  const transaction = db.transaction(() => {
    // 检查文章是否存在
    const existingPost = getPostById(id)
    if (!existingPost) {
      return null
    }
    
    // 更新文章基本信息
    const stmt = db.prepare(`
      UPDATE posts 
      SET 
        title = COALESCE(?, title),
        content = COALESCE(?, content),
        author_id = COALESCE(?, author_id),
        author_name = COALESCE(?, author_name),
        status = COALESCE(?, status),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)
    
    const result = stmt.run(title, content, author_id, author_name, status, id)
    
    if (result.changes === 0) {
      return null
    }
    
    // 如果提供了标签，更新标签关联
    if (tags !== undefined) {
      // 删除现有标签关联
      const deletePostTags = db.prepare('DELETE FROM post_tags WHERE post_id = ?')
      deletePostTags.run(id)
      
      // 添加新的标签关联
      if (tags.length > 0) {
        // 确保所有标签都存在
        const insertTag = db.prepare('INSERT OR IGNORE INTO tags (name) VALUES (?)')
        tags.forEach(tag => insertTag.run(tag))
        
        // 关联文章和标签
        const insertPostTag = db.prepare(`
          INSERT INTO post_tags (post_id, tag_id) 
          VALUES (?, (SELECT id FROM tags WHERE name = ?))
        `)
        tags.forEach(tag => insertPostTag.run(id, tag))
      }
    }
    
    return id
  })
  
  const result = transaction()
  return result ? getPostById(id) : null
}

// 删除文章
export function deletePost(id: number): boolean {
  const stmt = db.prepare('DELETE FROM posts WHERE id = ?')
  const result = stmt.run(id)
  return result.changes > 0
}

// 获取文章统计信息
export function getPostStats() {
  const stmt = db.prepare(`
    SELECT 
      COUNT(*) as total_posts,
      COUNT(CASE WHEN status = 'published' THEN 1 END) as published_count,
      COUNT(CASE WHEN status = 'draft' THEN 1 END) as draft_count,
      COUNT(DISTINCT author_id) as unique_authors
    FROM posts
  `)
  return stmt.get() as {
    total_posts: number
    published_count: number
    draft_count: number
    unique_authors: number
  }
}

// 获取所有标签
export function getAllTags(): { id: number; name: string; count: number }[] {
  const stmt = db.prepare(`
    SELECT 
      t.id, 
      t.name, 
      COUNT(pt.post_id) as count
    FROM tags t
    LEFT JOIN post_tags pt ON t.id = pt.tag_id
    GROUP BY t.id, t.name
    ORDER BY count DESC, t.name
  `)
  return stmt.all() as { id: number; name: string; count: number }[]
}

// 搜索文章
export function searchPosts(query: string, filters: PostFilters = {}): PaginatedPosts {
  const {
    page = 1,
    limit = 10,
    status
  } = filters

  let whereConditions = ['(p.title LIKE ? OR p.content LIKE ? OR p.author_name LIKE ?)']
  let params = [`%${query}%`, `%${query}%`, `%${query}%`]

  if (status) {
    whereConditions.push('p.status = ?')
    params.push(status)
  }

  const whereClause = `WHERE ${whereConditions.join(' AND ')}`

  // 获取总数
  const countStmt = db.prepare(`
    SELECT COUNT(*) as total
    FROM posts p
    ${whereClause}
  `)
  const total = (countStmt.get(...params) as { total: number }).total

  // 获取分页数据
  const offset = (page - 1) * limit
  const stmt = db.prepare(`
    SELECT 
      p.id, p.title, p.content, p.author_id, p.author_name, 
      p.status, p.created_at, p.updated_at,
      GROUP_CONCAT(t.name) as tags
    FROM posts p
    LEFT JOIN post_tags pt ON p.id = pt.post_id
    LEFT JOIN tags t ON pt.tag_id = t.id
    ${whereClause}
    GROUP BY p.id, p.title, p.content, p.author_id, p.author_name, 
             p.status, p.created_at, p.updated_at
    ORDER BY p.created_at DESC
    LIMIT ? OFFSET ?
  `)
  
  const posts = stmt.all(...params, limit, offset) as (Post & { tags: string })[]
  
  // 处理标签数据
  const processedPosts = posts.map(post => ({
    ...post,
    tags: post.tags ? post.tags.split(',') : []
  }))

  return {
    posts: processedPosts,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  }
}




