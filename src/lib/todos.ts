import db from './database'

export interface Todo {
  id: number
  text: string
  completed: boolean
  created_at: string
  updated_at: string
}

export interface CreateTodoData {
  text: string
  completed?: boolean
}

export interface UpdateTodoData {
  text?: string
  completed?: boolean
}

// 初始化待办事项表
function initTodosTable() {
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        completed INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)
    
    db.exec('CREATE INDEX IF NOT EXISTS idx_todos_completed ON todos (completed)')
    db.exec('CREATE INDEX IF NOT EXISTS idx_todos_created_at ON todos (created_at)')
  } catch (error) {
    console.error('初始化待办事项表失败:', error)
  }
}

// 初始化表
initTodosTable()

// 插入初始数据
function seedTodos() {
  const todoCount = db.prepare('SELECT COUNT(*) as count FROM todos').get() as { count: number }
  
  if (todoCount.count === 0) {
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
  }
}

seedTodos()

// 获取所有待办事项
export function getAllTodos(): Todo[] {
  const stmt = db.prepare(`
    SELECT 
      id,
      text,
      completed,
      created_at,
      updated_at
    FROM todos
    ORDER BY created_at DESC
  `)
  
  const todos = stmt.all() as Todo[]
  
  // 转换 completed 为布尔值
  return todos.map(todo => ({
    ...todo,
    completed: Boolean(todo.completed)
  }))
}

// 根据ID获取待办事项
export function getTodoById(id: number): Todo | null {
  const stmt = db.prepare(`
    SELECT 
      id,
      text,
      completed,
      created_at,
      updated_at
    FROM todos
    WHERE id = ?
  `)
  
  const todo = stmt.get(id) as Todo | undefined
  
  if (!todo) {
    return null
  }
  
  return {
    ...todo,
    completed: Boolean(todo.completed)
  }
}

// 创建待办事项
export function createTodo(data: CreateTodoData): Todo {
  const stmt = db.prepare(`
    INSERT INTO todos (text, completed)
    VALUES (?, ?)
  `)
  
  const completed = data.completed ? 1 : 0
  const result = stmt.run(data.text, completed)
  
  const newTodo = getTodoById(result.lastInsertRowid as number)
  if (!newTodo) {
    throw new Error('创建待办事项失败')
  }
  
  return newTodo
}

// 更新待办事项
export function updateTodo(id: number, data: UpdateTodoData): Todo | null {
  const existingTodo = getTodoById(id)
  if (!existingTodo) {
    return null
  }
  
  const updates: string[] = []
  const values: any[] = []
  
  if (data.text !== undefined) {
    updates.push('text = ?')
    values.push(data.text)
  }
  
  if (data.completed !== undefined) {
    updates.push('completed = ?')
    values.push(data.completed ? 1 : 0)
  }
  
  if (updates.length === 0) {
    return existingTodo
  }
  
  updates.push('updated_at = CURRENT_TIMESTAMP')
  values.push(id)
  
  const stmt = db.prepare(`
    UPDATE todos
    SET ${updates.join(', ')}
    WHERE id = ?
  `)
  
  stmt.run(...values)
  
  return getTodoById(id)
}

// 删除待办事项
export function deleteTodo(id: number): boolean {
  const stmt = db.prepare('DELETE FROM todos WHERE id = ?')
  const result = stmt.run(id)
  
  return result.changes > 0
}
