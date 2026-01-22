import db from './database'

export interface User {
  id: number
  name: string
  email: string
  role: string
  created_at: string
  updated_at: string
}

export interface CreateUserData {
  name: string
  email: string
  role?: string
}

export interface UpdateUserData {
  name?: string
  email?: string
  role?: string
}

// 获取所有用户
export function getAllUsers(): User[] {
  const stmt = db.prepare(`
    SELECT id, name, email, role, created_at, updated_at 
    FROM users 
    ORDER BY created_at DESC
  `)
  return stmt.all() as User[]
}

// 根据ID获取用户
export function getUserById(id: number): User | null {
  const stmt = db.prepare(`
    SELECT id, name, email, role, created_at, updated_at 
    FROM users 
    WHERE id = ?
  `)
  return stmt.get(id) as User | null
}

// 根据邮箱获取用户
export function getUserByEmail(email: string): User | null {
  const stmt = db.prepare(`
    SELECT id, name, email, role, created_at, updated_at 
    FROM users 
    WHERE email = ?
  `)
  return stmt.get(email) as User | null
}

// 创建用户
export function createUser(userData: CreateUserData): User {
  const { name, email, role = 'user' } = userData
  
  const stmt = db.prepare(`
    INSERT INTO users (name, email, role) 
    VALUES (?, ?, ?)
  `)
  
  const result = stmt.run(name, email, role)
  const userId = result.lastInsertRowid as number
  
  return getUserById(userId)!
}

// 更新用户
export function updateUser(id: number, userData: UpdateUserData): User | null {
  const { name, email, role } = userData
  
  // 检查用户是否存在
  const existingUser = getUserById(id)
  if (!existingUser) {
    return null
  }
  
  // 如果更新邮箱，检查是否已被其他用户使用
  if (email && email !== existingUser.email) {
    const userWithEmail = getUserByEmail(email)
    if (userWithEmail) {
      throw new Error('邮箱已被其他用户使用')
    }
  }
  
  const stmt = db.prepare(`
    UPDATE users 
    SET 
      name = COALESCE(?, name),
      email = COALESCE(?, email),
      role = COALESCE(?, role),
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `)
  
  const result = stmt.run(name, email, role, id)
  
  if (result.changes === 0) {
    return null
  }
  
  return getUserById(id)
}

// 删除用户
export function deleteUser(id: number): boolean {
  const stmt = db.prepare('DELETE FROM users WHERE id = ?')
  const result = stmt.run(id)
  return result.changes > 0
}

// 获取用户统计信息
export function getUserStats() {
  const stmt = db.prepare(`
    SELECT 
      COUNT(*) as total_users,
      COUNT(CASE WHEN role = 'admin' THEN 1 END) as admin_count,
      COUNT(CASE WHEN role = 'user' THEN 1 END) as user_count,
      COUNT(CASE WHEN role = 'moderator' THEN 1 END) as moderator_count
    FROM users
  `)
  return stmt.get() as {
    total_users: number
    admin_count: number
    user_count: number
    moderator_count: number
  }
}

// 搜索用户
export function searchUsers(query: string): User[] {
  const stmt = db.prepare(`
    SELECT id, name, email, role, created_at, updated_at 
    FROM users 
    WHERE name LIKE ? OR email LIKE ?
    ORDER BY created_at DESC
  `)
  const searchTerm = `%${query}%`
  return stmt.all(searchTerm, searchTerm) as User[]
}




