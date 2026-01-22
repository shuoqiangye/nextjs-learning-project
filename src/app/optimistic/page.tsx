'use client'

import { useState, useEffect, useOptimistic, useTransition } from 'react'
import { CheckCircle2, Circle, Trash2, Plus, Loader2, Zap, Info } from 'lucide-react'
import CodeBlock from '@/components/CodeBlock'

interface Todo {
  id: number
  text: string
  completed: boolean
  created_at: string
  updated_at: string
}

// API 函数
async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch('/api/todos')
  if (!response.ok) {
    throw new Error('获取待办事项失败')
  }
  return response.json()
}

async function createTodo(text: string): Promise<Todo> {
  const response = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })
  if (!response.ok) {
    throw new Error('创建待办事项失败')
  }
  return response.json()
}

async function toggleTodo(id: number, completed: boolean): Promise<Todo> {
  const response = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  })
  if (!response.ok) {
    throw new Error('更新待办事项失败')
  }
  return response.json()
}

async function deleteTodo(id: number): Promise<void> {
  const response = await fetch(`/api/todos/${id}`, {
    method: 'DELETE'
  })
  if (!response.ok) {
    throw new Error('删除待办事项失败')
  }
}

export default function OptimisticPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [newTodoText, setNewTodoText] = useState('')
  const [isPending, startTransition] = useTransition()

  // 使用 useOptimistic 实现乐观更新
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, action: { type: 'toggle' | 'add' | 'delete'; todo: Todo }) => {
      switch (action.type) {
        case 'toggle':
          return state.map(t =>
            t.id === action.todo.id ? { ...t, completed: action.todo.completed } : t
          )
        case 'add':
          return [...state, action.todo]
        case 'delete':
          return state.filter(t => t.id !== action.todo.id)
        default:
          return state
      }
    }
  )

  // 加载待办事项
  const loadTodos = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchTodos()
      setTodos(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败')
    } finally {
      setLoading(false)
    }
  }

  // 初始化加载
  useEffect(() => {
    loadTodos()
  }, [])

  // 添加待办事项
  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTodoText.trim()) return

    const tempId = Date.now() // 临时ID
    const optimisticTodo: Todo = {
      id: tempId,
      text: newTodoText.trim(),
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    // 立即更新UI（乐观更新）- 必须在 startTransition 中
    startTransition(() => {
      addOptimisticTodo({ type: 'add', todo: optimisticTodo })
    })
    setNewTodoText('')

    try {
      // 后台创建
      const newTodo = await createTodo(optimisticTodo.text)
      
      // 用服务器返回的数据替换临时数据
      startTransition(() => {
        setTodos(prev => prev.map(t => t.id === tempId ? newTodo : t))
      })
    } catch (err) {
      // 回滚：移除临时添加的待办事项
      startTransition(() => {
        setTodos(prev => prev.filter(t => t.id !== tempId))
      })
      alert('添加失败，请重试')
    }
  }

  // 切换完成状态
  const handleToggleTodo = async (id: number, currentCompleted: boolean) => {
    const optimisticTodo: Todo = {
      ...optimisticTodos.find(t => t.id === id)!,
      completed: !currentCompleted
    }

    // 立即更新UI（乐观更新）- 必须在 startTransition 中
    startTransition(() => {
      addOptimisticTodo({ type: 'toggle', todo: optimisticTodo })
    })

    try {
      // 后台更新
      const updated = await toggleTodo(id, !currentCompleted)
      
      // 用服务器返回的数据更新
      startTransition(() => {
        setTodos(prev => prev.map(t => t.id === id ? updated : t))
      })
    } catch (err) {
      // 回滚：恢复原始状态
      startTransition(() => {
        setTodos(prev => prev.map(t => 
          t.id === id ? { ...t, completed: currentCompleted } : t
        ))
      })
      alert('更新失败，请重试')
    }
  }

  // 删除待办事项
  const handleDeleteTodo = async (id: number) => {
    const todoToDelete = optimisticTodos.find(t => t.id === id)
    
    // 立即更新UI（乐观更新）- 必须在 startTransition 中
    startTransition(() => {
      addOptimisticTodo({ type: 'delete', todo: { id } as Todo })
    })

    try {
      // 后台删除
      await deleteTodo(id)
      
      // 从状态中移除
      startTransition(() => {
        setTodos(prev => prev.filter(t => t.id !== id))
      })
    } catch (err) {
      // 回滚：恢复待办事项
      if (todoToDelete) {
        startTransition(() => {
          setTodos(prev => [...prev, todoToDelete].sort((a, b) => 
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          ))
        })
      }
      alert('删除失败，请重试')
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">useOptimistic 演示</h1>

        {/* 介绍 */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start">
            <Zap className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-blue-900 mb-2">什么是 useOptimistic？</h2>
              <p className="text-blue-800 mb-4">
                <code className="bg-blue-100 px-2 py-1 rounded">useOptimistic</code> 是 React 19 的新 Hook，
                用于实现乐观更新（Optimistic Updates）。它允许你在等待服务器响应时立即更新UI，
                提供更好的用户体验。如果操作失败，会自动回滚到原始状态。
              </p>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                  <Info className="w-4 h-4 mr-2" />
              优势：
                </h3>
                <ul className="text-blue-800 space-y-1 text-sm">
                  <li>• 立即响应用户操作，无需等待服务器</li>
                  <li>• 自动处理回滚，操作失败时恢复原状</li>
                  <li>• 代码简洁，无需手动管理临时状态</li>
                  <li>• 提升用户体验，感觉更快更流畅</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 代码示例 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">代码示例</h2>
          
          <CodeBlock
            code={`import { useOptimistic, useTransition } from 'react'

function TodoList({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, setTodos] = useState(initialTodos)
  const [isPending, startTransition] = useTransition()
  
  // 使用 useOptimistic
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, action) => {
      switch (action.type) {
        case 'toggle':
          return state.map(t =>
            t.id === action.todo.id 
              ? { ...t, completed: !t.completed }
              : t
          )
        case 'add':
          return [...state, action.todo]
        case 'delete':
          return state.filter(t => t.id !== action.todo.id)
        default:
          return state
      }
    }
  )

  const handleToggle = async (id: number) => {
    const todo = optimisticTodos.find(t => t.id === id)!
    
    // 立即更新UI（乐观更新）- 必须在 startTransition 中
    startTransition(() => {
      addOptimisticTodo({ 
        type: 'toggle', 
        todo: { ...todo, completed: !todo.completed }
      })
    })
    
    try {
      // 后台更新
      const updated = await toggleTodo(id, !todo.completed)
      startTransition(() => {
        setTodos(prev => prev.map(t => t.id === id ? updated : t))
      })
    } catch (error) {
      // 回滚：恢复原始状态
      startTransition(() => {
        setTodos(prev => prev.map(t => 
          t.id === id ? { ...t, completed: todo.completed } : t
        ))
      })
      alert('更新失败')
    }
  }
  
  return (
    <div>
      {optimisticTodos.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => handleToggle(todo.id)}
            disabled={isPending}
          />
          <span>{todo.text}</span>
        </div>
      ))}
    </div>
  )
}`}
            language="typescript"
            title="useOptimistic 使用示例（正确用法）"
          />
        </div>

        {/* 实际演示 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">实际演示</h2>
            {isPending && (
              <div className="flex items-center text-gray-600">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span className="text-sm">同步中...</span>
              </div>
            )}
          </div>

          <p className="text-gray-600 mb-6">
            下面的待办事项列表使用了 <code className="bg-gray-100 px-2 py-1 rounded">useOptimistic</code>。
            当你点击复选框或删除按钮时，UI会立即更新，无需等待服务器响应。
            如果操作失败，会自动回滚到原始状态。
          </p>

          {/* 添加待办事项表单 */}
          <form onSubmit={handleAddTodo} className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="输入新的待办事项..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                添加
              </button>
            </div>
          </form>

          {/* 错误提示 */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
              {error}
            </div>
          )}

          {/* 待办事项列表 */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : optimisticTodos.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              暂无待办事项，添加一个开始吧！
            </div>
          ) : (
            <div className="space-y-2">
              {optimisticTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                >
                  <button
                    onClick={() => handleToggleTodo(todo.id, todo.completed)}
                    className="flex-shrink-0 text-gray-400 hover:text-blue-600 transition-colors"
                    title={todo.completed ? '标记为未完成' : '标记为完成'}
                  >
                    {todo.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>
                  
                  <span
                    className={`flex-1 ${
                      todo.completed
                        ? 'text-gray-500 line-through'
                        : 'text-gray-900'
                    }`}
                  >
                    {todo.text}
                  </span>
                  
                  <button
                    onClick={() => handleDeleteTodo(todo.id)}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                    title="删除"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 统计信息 */}
          {optimisticTodos.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>
                  总计: {optimisticTodos.length} 项
                </span>
                <span>
                  已完成: {optimisticTodos.filter(t => t.completed).length} 项
                </span>
                <span>
                  未完成: {optimisticTodos.filter(t => !t.completed).length} 项
                </span>
              </div>
            </div>
          )}
        </div>

        {/* 对比说明 */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">与传统方式对比</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="font-semibold text-red-900 mb-3">❌ 传统方式（React 18）</h3>
              <ul className="text-red-800 text-sm space-y-2">
                <li>• 需要手动管理 loading 状态</li>
                <li>• 需要手动实现回滚逻辑</li>
                <li>• 需要跟踪临时状态</li>
                <li>• 代码复杂，容易出错</li>
                <li>• 用户体验较差（需要等待）</li>
              </ul>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="font-semibold text-green-900 mb-3">✅ useOptimistic（React 19）</h3>
              <ul className="text-green-800 text-sm space-y-2">
                <li>• 自动管理乐观状态</li>
                <li>• 自动处理回滚</li>
                <li>• 代码简洁清晰</li>
                <li>• 内置错误处理</li>
                <li>• 更好的用户体验</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
