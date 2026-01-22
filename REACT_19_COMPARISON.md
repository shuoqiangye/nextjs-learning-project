# React 19 vs React 18 特性对比

本文档详细对比 React 19 新特性与 React 18 的传统做法。

---

## 1. 表单处理：Actions vs 手动状态管理

### ❌ React 18 方式：手动管理状态

```tsx
'use client'

import { useState } from 'react'

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
      })
      
      if (!response.ok) {
        throw new Error('提交失败')
      }
      
      setSuccess(true)
      setName('')
      setEmail('')
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="姓名"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="邮箱"
      />
      {error && <div className="error">{error}</div>}
      {success && <div className="success">提交成功！</div>}
      <button type="submit" disabled={loading}>
        {loading ? '提交中...' : '提交'}
      </button>
    </form>
  )
}
```

**问题：**
- 需要手动管理 loading、error、success 状态
- 需要手动处理表单验证
- 代码冗长，容易出错
- 需要手动阻止默认提交行为

---

### ✅ React 19 方式：使用 Actions

```tsx
// app/actions/contact.ts
'use server'

export async function submitContact(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  
  // 验证
  if (!name || !email) {
    return { error: '请填写所有字段' }
  }
  
  try {
    // 处理提交
    await saveContact({ name, email })
    return { success: true }
  } catch (error) {
    return { error: '提交失败，请重试' }
  }
}

// app/components/ContactForm.tsx
'use client'

import { submitContact } from '@/app/actions/contact'
import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()
  
  return (
    <button type="submit" disabled={pending}>
      {pending ? '提交中...' : '提交'}
    </button>
  )
}

export default function ContactForm() {
  return (
    <form action={submitContact}>
      <input name="name" placeholder="姓名" required />
      <input type="email" name="email" placeholder="邮箱" required />
      <SubmitButton />
    </form>
  )
}
```

**优势：**
- ✅ 自动处理 loading 状态（通过 `useFormStatus`）
- ✅ 自动处理表单数据（FormData）
- ✅ 无需手动阻止默认行为
- ✅ 支持渐进式增强（无 JS 也能工作）
- ✅ 代码更简洁，更易维护

---

## 2. 表单状态管理：useFormState vs useState

### ❌ React 18 方式：手动管理表单状态和错误

```tsx
'use client'

import { useState } from 'react'

function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        setError(data.message || '登录失败')
        return
      }
      
      // 登录成功
      window.location.href = '/dashboard'
    } catch (err) {
      setError('网络错误，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="用户名"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="密码"
      />
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={loading}>
        {loading ? '登录中...' : '登录'}
      </button>
    </form>
  )
}
```

---

### ✅ React 19 方式：使用 useFormState

```tsx
'use client'

import { useFormState } from 'react-dom'

async function loginAction(
  prevState: { error?: string } | null,
  formData: FormData
) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string
  
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    
    const data = await response.json()
    
    if (!response.ok) {
      return { error: data.message || '登录失败' }
    }
    
    // 登录成功
    window.location.href = '/dashboard'
    return null
  } catch (err) {
    return { error: '网络错误，请重试' }
  }
}

export default function LoginForm() {
  const [state, formAction] = useFormState(loginAction, null)

  return (
    <form action={formAction}>
      <input name="username" placeholder="用户名" required />
      <input type="password" name="password" placeholder="密码" required />
      {state?.error && <div className="error">{state.error}</div>}
      <button type="submit">登录</button>
    </form>
  )
}
```

**优势：**
- ✅ 自动管理表单状态
- ✅ 内置错误处理机制
- ✅ 支持状态持久化
- ✅ 代码更简洁

---

## 3. 乐观更新：useOptimistic vs 手动实现

### ❌ React 18 方式：手动实现乐观更新

```tsx
'use client'

import { useState } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

function TodoList({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, setTodos] = useState(initialTodos)
  const [optimisticTodos, setOptimisticTodos] = useState<Todo[]>([])
  const [pendingIds, setPendingIds] = useState<Set<number>>(new Set())

  const toggleTodo = async (id: number) => {
    // 1. 立即更新 UI（乐观更新）
    const todo = todos.find(t => t.id === id)
    if (!todo) return
    
    const optimisticTodo = { ...todo, completed: !todo.completed }
    setOptimisticTodos(prev => [...prev, optimisticTodo])
    setPendingIds(prev => new Set(prev).add(id))
    
    // 2. 更新本地状态
    setTodos(prev => prev.map(t => 
      t.id === id ? optimisticTodo : t
    ))
    
    try {
      // 3. 发送请求
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed })
      })
      
      if (!response.ok) {
        throw new Error('更新失败')
      }
      
      const updatedTodo = await response.json()
      
      // 4. 用服务器响应更新状态
      setTodos(prev => prev.map(t => 
        t.id === id ? updatedTodo : t
      ))
    } catch (error) {
      // 5. 回滚乐观更新
      setTodos(prev => prev.map(t => 
        t.id === id ? todo : t
      ))
      alert('更新失败，请重试')
    } finally {
      // 6. 清理
      setOptimisticTodos(prev => prev.filter(t => t.id !== id))
      setPendingIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            disabled={pendingIds.has(todo.id)}
          />
          <span style={{ opacity: pendingIds.has(todo.id) ? 0.5 : 1 }}>
            {todo.text}
          </span>
          {pendingIds.has(todo.id) && <span>保存中...</span>}
        </div>
      ))}
    </div>
  )
}
```

**问题：**
- 需要手动管理乐观状态
- 需要手动处理回滚逻辑
- 需要跟踪待处理的 ID
- 代码复杂，容易出错

---

### ✅ React 19 方式：使用 useOptimistic

```tsx
'use client'

import { useOptimistic } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

async function toggleTodo(id: number, completed: boolean) {
  const response = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  })
  
  if (!response.ok) {
    throw new Error('更新失败')
  }
  
  return response.json()
}

function TodoList({ initialTodos }: { initialTodos: Todo[] }) {
  const [todos, setTodos] = useState(initialTodos)
  
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo: Todo) => 
      state.map(t => t.id === newTodo.id ? newTodo : t)
  )

  const handleToggle = async (id: number) => {
    const todo = optimisticTodos.find(t => t.id === id)
    if (!todo) return
    
    // 立即更新 UI
    addOptimisticTodo({ ...todo, completed: !todo.completed })
    
    try {
      // 后台更新
      const updated = await toggleTodo(id, !todo.completed)
      setTodos(prev => prev.map(t => t.id === id ? updated : t))
    } catch (error) {
      // 自动回滚到原始状态
      alert('更新失败，请重试')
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
          />
          <span>{todo.text}</span>
        </div>
      ))}
    </div>
  )
}
```

**优势：**
- ✅ 自动管理乐观状态
- ✅ 自动处理回滚
- ✅ 代码简洁，逻辑清晰
- ✅ 更好的用户体验

---

## 4. Ref 传递：直接传递 vs forwardRef

### ❌ React 18 方式：必须使用 forwardRef

```tsx
import { forwardRef } from 'react'

// 需要 forwardRef 才能传递 ref
const MyInput = forwardRef<HTMLInputElement, { label: string }>(
  ({ label }, ref) => {
    return (
      <div>
        <label>{label}</label>
        <input ref={ref} />
      </div>
    )
  }
)

MyInput.displayName = 'MyInput'

// 使用
function Form() {
  const inputRef = useRef<HTMLInputElement>(null)
  
  return <MyInput ref={inputRef} label="姓名" />
}
```

**问题：**
- 需要额外的 `forwardRef` 包装
- 需要设置 `displayName`
- TypeScript 类型定义复杂

---

### ✅ React 19 方式：直接传递 ref

```tsx
// 可以直接接收 ref 作为 prop
function MyInput({ 
  ref, 
  label 
}: { 
  ref: React.Ref<HTMLInputElement>
  label: string 
}) {
  return (
    <div>
      <label>{label}</label>
      <input ref={ref} />
    </div>
  )
}

// 使用方式相同
function Form() {
  const inputRef = useRef<HTMLInputElement>(null)
  
  return <MyInput ref={inputRef} label="姓名" />
}
```

**优势：**
- ✅ 无需 `forwardRef`
- ✅ 更直观的 API
- ✅ 更简单的类型定义

---

## 5. Context 使用：简化 Provider

### ❌ React 18 方式：需要单独的 Provider 组件

```tsx
import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext<{
  theme: 'light' | 'dark'
  toggleTheme: () => void
} | null>(null)

// 需要单独的 Provider 组件
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// 使用
function App() {
  return (
    <ThemeProvider>
      <MyComponent />
    </ThemeProvider>
  )
}
```

---

### ✅ React 19 方式：Context 作为 Provider

```tsx
import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext<{
  theme: 'light' | 'dark'
  toggleTheme: () => void
} | null>(null)

function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// 使用：直接使用 Context 作为 Provider
function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }
  
  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <MyComponent />
    </ThemeContext>
  )
}
```

**优势：**
- ✅ 更简洁的 API
- ✅ 减少组件嵌套
- ✅ 更直观的使用方式

---

## 6. Promise 处理：use Hook vs useEffect

### ❌ React 18 方式：使用 useEffect 处理 Promise

```tsx
'use client'

import { useState, useEffect } from 'react'

function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    
    async function fetchUser() {
      setLoading(true)
      setError(null)
      
      try {
        const response = await fetch(`/api/users/${userId}`)
        if (!response.ok) {
          throw new Error('获取用户失败')
        }
        const userData = await response.json()
        
        if (!cancelled) {
          setUser(userData)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error('未知错误'))
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }
    
    fetchUser()
    
    return () => {
      cancelled = true
    }
  }, [userId])

  if (loading) return <div>加载中...</div>
  if (error) return <div>错误: {error.message}</div>
  if (!user) return <div>用户不存在</div>

  return <div>{user.name}</div>
}
```

**问题：**
- 需要手动管理 loading、error 状态
- 需要处理取消逻辑
- 代码冗长

---

### ✅ React 19 方式：使用 use Hook

```tsx
'use client'

import { use, Suspense } from 'react'

// 创建 Promise
function fetchUser(userId: number): Promise<User> {
  return fetch(`/api/users/${userId}`)
    .then(res => {
      if (!res.ok) throw new Error('获取用户失败')
      return res.json()
    })
}

function UserProfile({ userPromise }: { userPromise: Promise<User> }) {
  // 直接读取 Promise
  const user = use(userPromise)
  
  return <div>{user.name}</div>
}

// 使用
function App({ userId }: { userId: number }) {
  const userPromise = fetchUser(userId)
  
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <ErrorBoundary fallback={<div>错误</div>}>
        <UserProfile userPromise={userPromise} />
      </ErrorBoundary>
    </Suspense>
  )
}
```

**优势：**
- ✅ 自动处理 Promise 状态
- ✅ 与 Suspense 集成
- ✅ 代码更简洁
- ✅ 更好的错误处理

---

## 7. 文档元数据：组件内定义 vs 单独处理

### ❌ React 18 方式：使用 next/head 或 layout

```tsx
// pages/blog/[id].tsx (Pages Router)
import Head from 'next/head'

export default function BlogPost({ post }: { post: Post }) {
  return (
    <>
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={post.description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
      </Head>
      <article>{post.content}</article>
    </>
  )
}

// 或使用 layout.tsx (App Router)
export const metadata = {
  title: 'Blog Post',
  description: '...'
}
```

---

### ✅ React 19 方式：直接在组件中返回

```tsx
// app/blog/[id]/page.tsx
export default function BlogPost({ post }: { post: Post }) {
  return (
    <>
      <title>{post.title}</title>
      <meta name="description" content={post.description} />
      <meta property="og:title" content={post.title} />
      <meta property="og:description" content={post.description} />
      <article>{post.content}</article>
    </>
  )
}
```

**优势：**
- ✅ 更直观
- ✅ 元数据与内容在一起
- ✅ 支持动态元数据

---

## 8. 自动批处理：改进的批处理机制

### ❌ React 18 方式：部分批处理

```tsx
function handleClick() {
  // 这些会批处理（同步）
  setCount(c => c + 1)
  setFlag(f => !f)
  
  // 但异步操作不会自动批处理
  setTimeout(() => {
    setCount(c => c + 1)  // 单独渲染
    setFlag(f => !f)      // 单独渲染（两次渲染）
  }, 1000)
  
  // Promise 也不会自动批处理
  fetch('/api/data').then(() => {
    setCount(c => c + 1)  // 单独渲染
    setFlag(f => !f)      // 单独渲染（两次渲染）
  })
}
```

---

### ✅ React 19 方式：全面自动批处理

```tsx
function handleClick() {
  // 同步操作：批处理（一次渲染）
  setCount(c => c + 1)
  setFlag(f => !f)
  
  // 异步操作：也自动批处理（一次渲染）
  setTimeout(() => {
    setCount(c => c + 1)
    setFlag(f => !f)  // 只触发一次渲染
  }, 1000)
  
  // Promise：也自动批处理（一次渲染）
  fetch('/api/data').then(() => {
    setCount(c => c + 1)
    setFlag(f => !f)  // 只触发一次渲染
  })
}
```

**优势：**
- ✅ 减少不必要的渲染
- ✅ 更好的性能
- ✅ 自动优化

---

## 9. 错误处理：改进的错误边界

### ❌ React 18 方式：基础错误边界

```tsx
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <div>出错了: {this.state.error?.message}</div>
    }
    return this.props.children
  }
}
```

---

### ✅ React 19 方式：函数式错误边界（Next.js App Router）

```tsx
// app/error.tsx
'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div>
      <h2>出错了</h2>
      <p>{error.message}</p>
      {error.digest && <p>错误ID: {error.digest}</p>}
      <button onClick={reset}>重试</button>
    </div>
  )
}
```

**优势：**
- ✅ 函数式组件（无需类组件）
- ✅ 内置 reset 功能
- ✅ 更好的错误信息（digest）
- ✅ 与 Next.js 深度集成

---

## 10. 实际项目对比示例

### 你的项目中的表单处理（React 18 方式）

```tsx
// 当前实现：使用 react-hook-form
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function FormsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  
  const contactForm = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { /* ... */ }
  })

  const onSubmitContact = (data: ContactFormData) => {
    console.log('联系表单数据:', data)
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 3000)
  }
  
  // ... 大量表单代码
}
```

### React 19 改进版本

```tsx
// app/actions/contact.ts
'use server'

import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, '姓名至少需要2个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  // ...
})

export async function submitContact(
  prevState: { success?: boolean; errors?: Record<string, string> } | null,
  formData: FormData
) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    // ...
  }
  
  const result = contactSchema.safeParse(data)
  
  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors
    }
  }
  
  // 保存数据
  await saveContact(result.data)
  
  return { success: true }
}

// app/forms/page.tsx
'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { submitContact } from '@/app/actions/contact'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? '提交中...' : '提交'}
    </button>
  )
}

export default function FormsPage() {
  const [state, formAction] = useFormState(submitContact, null)
  
  return (
    <form action={formAction}>
      <input name="name" />
      {state?.errors?.name && <span>{state.errors.name}</span>}
      <input type="email" name="email" />
      {state?.errors?.email && <span>{state.errors.email}</span>}
      {state?.success && <div>提交成功！</div>}
      <SubmitButton />
    </form>
  )
}
```

---

## 总结对比表

| 特性 | React 18 | React 19 | 优势 |
|------|----------|----------|------|
| **表单处理** | 手动管理状态 | Actions + useFormStatus | 自动处理，代码更简洁 |
| **表单状态** | useState | useFormState | 内置错误处理 |
| **乐观更新** | 手动实现 | useOptimistic | 自动回滚，代码简洁 |
| **Ref 传递** | forwardRef | 直接传递 | 更直观的 API |
| **Context** | Provider 组件 | Context 作为 Provider | 减少嵌套 |
| **Promise** | useEffect | use Hook | 自动处理，Suspense 集成 |
| **元数据** | next/head | 组件内定义 | 更直观 |
| **批处理** | 部分批处理 | 全面批处理 | 更好的性能 |
| **错误处理** | 类组件 | 函数式组件 | 更现代，更好的集成 |

---

## 迁移建议

1. **优先迁移表单处理**：使用 Actions 替代手动状态管理
2. **使用 useOptimistic**：提升用户体验的乐观更新
3. **简化 ref 传递**：移除不必要的 forwardRef
4. **利用自动批处理**：减少手动优化代码

---

## 参考资源

- [React 19 官方文档](https://react.dev/blog/2024/04/25/react-19)
- [React 19 升级指南](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)
- [Next.js 15 + React 19](https://nextjs.org/docs)
