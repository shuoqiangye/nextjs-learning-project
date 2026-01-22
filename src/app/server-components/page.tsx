import CodeBlock from '@/components/CodeBlock'
import { Database, Zap, Shield, Globe, ArrowRight, Code, Users, MousePointer } from 'lucide-react'
import UserListServer from '@/components/UserListServer'
import UserListClient from '@/components/UserListClient'
import CounterServer from '@/components/CounterServer'
import CounterClient from '@/components/CounterClient'

// Server Component 示例 - 获取数据
async function ServerDataComponent() {
  // 在服务端获取数据
  const data = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'no-store'
  }).then(res => res.json())
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <h3 className="font-semibold text-green-900 mb-2">Server Component 数据获取</h3>
      <p className="text-green-700 text-sm">标题: {data.title}</p>
      <p className="text-green-700 text-sm">用户ID: {data.userId}</p>
    </div>
  )
}

export default function ServerComponentsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Server vs Client Components</h1>
        
        {/* 介绍 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Database className="w-6 h-6 mr-2" />
            什么是 Server Components？
          </h2>
          <p className="text-gray-600 mb-6">
            Server Components 是 React 18 和 Next.js 13 引入的新特性，允许组件在服务端渲染。
            默认情况下，Next.js App Router 中的所有组件都是 Server Components，除非你使用 <code className="bg-gray-100 px-2 py-1 rounded">'use client'</code> 指令。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-900 mb-3 flex items-center">
                <Database className="w-5 h-5 mr-2" />
                Server Components 优势
              </h3>
              <ul className="text-green-700 text-sm space-y-2">
                <li>✅ 减少客户端 JavaScript 包大小</li>
                <li>✅ 提升首屏加载速度</li>
                <li>✅ 更好的 SEO 支持</li>
                <li>✅ 直接访问后端资源（数据库、文件系统）</li>
                <li>✅ 自动代码分割</li>
                <li>✅ 更安全的敏感数据处理</li>
              </ul>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
              <h3 className="font-semibold text-orange-900 mb-3 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Server Components 限制
              </h3>
              <ul className="text-orange-700 text-sm space-y-2">
                <li>❌ 不能使用 useState/useEffect</li>
                <li>❌ 不能使用浏览器 API（localStorage、window 等）</li>
                <li>❌ 不能添加事件处理器（onClick、onChange 等）</li>
                <li>❌ 不能使用客户端状态管理</li>
                <li>❌ 不能使用某些第三方库（需要浏览器环境）</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 实际对比示例 1: 数据获取 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Users className="w-6 h-6 mr-2" />
            对比示例 1: 获取用户列表
          </h2>
          <p className="text-gray-600 mb-6">
            同一个功能（获取用户列表）用两种方式实现，观察它们的差异：
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <UserListServer />
            <UserListClient />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Server Component 实现</h3>
              <CodeBlock
                code={`// 默认是 Server Component，无需 'use client'
import { getAllUsers } from '@/lib/users'

export default async function UserListServer() {
  // 直接在服务端获取数据，无需 API 调用
  const users = getAllUsers()
  
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  )
}`}
                language="typescript"
                title="Server Component 代码"
              />
              <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 mb-2">特点：</h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• 数据在服务端获取，首次渲染即包含数据</li>
                  <li>• 无需客户端 JavaScript，减少包大小</li>
                  <li>• SEO 友好，搜索引擎可以直接看到内容</li>
                  <li>• 可以直接访问数据库，无需 API 层</li>
                  <li>• 更快的首屏加载</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Component 实现</h3>
              <CodeBlock
                code={`'use client'

import { useState, useEffect } from 'react'

export default function UserListClient() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch('/api/users')
      const data = await response.json()
      setUsers(data)
      setLoading(false)
    }
    fetchUsers()
  }, [])

  if (loading) return <div>加载中...</div>

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  )
}`}
                language="typescript"
                title="Client Component 代码"
              />
              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">特点：</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• 需要客户端 JavaScript 和 API 调用</li>
                  <li>• 首次渲染为空，需要等待数据加载</li>
                  <li>• 增加客户端包大小（useState、useEffect）</li>
                  <li>• 需要额外的 API 路由</li>
                  <li>• 可能影响 SEO（内容在客户端加载）</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 实际对比示例 2: 交互功能 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <MousePointer className="w-6 h-6 mr-2" />
            对比示例 2: 计数器交互
          </h2>
          <p className="text-gray-600 mb-6">
            交互功能只能用 Client Component 实现，Server Component 无法实现：
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <CounterServer />
            <CounterClient />
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 text-sm">
              <strong>关键区别：</strong> Server Component 无法实现交互功能（如点击按钮、输入表单等），
              这些功能必须使用 Client Component。但 Server Component 可以获取数据并传递给 Client Component。
            </p>
          </div>
        </div>

        {/* 代码对比 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Code className="w-6 h-6 mr-2" />
            代码对比总结
          </h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Server Component</h3>
                <CodeBlock
                  code={`// 默认是 Server Component
// 无需 'use client' 指令

async function MyComponent() {
  // ✅ 可以直接使用 async/await
  const data = await fetch('/api/data')
  
  // ✅ 可以直接访问数据库
  const users = getAllUsers()
  
  // ✅ 可以直接读取文件系统
  const file = await fs.readFile('...')
  
  return <div>{/* 渲染内容 */}</div>
}`}
                  language="typescript"
                  title="Server Component 特点"
                />
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Client Component</h3>
                <CodeBlock
                  code={`'use client'
// 必须添加 'use client' 指令

import { useState, useEffect } from 'react'

function MyComponent() {
  // ✅ 可以使用 Hooks
  const [count, setCount] = useState(0)
  
  // ✅ 可以使用事件处理器
  const handleClick = () => {
    setCount(count + 1)
  }
  
  // ✅ 可以使用浏览器 API
  useEffect(() => {
    localStorage.setItem('key', 'value')
  }, [])
  
  return (
    <button onClick={handleClick}>
      点击: {count}
    </button>
  )
}`}
                  language="typescript"
                  title="Client Component 特点"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 混合使用 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Zap className="w-6 h-6 mr-2" />
            最佳实践：混合使用
          </h2>
          <p className="text-gray-600 mb-6">
            在实际项目中，通常将 Server Component 和 Client Component 结合使用：
          </p>
          
          <CodeBlock
            code={`// Server Component - 获取数据
async function UserDashboard() {
  // 在服务端获取数据
  const users = getAllUsers()
  
  return (
    <div>
      <h1>用户仪表板</h1>
      {/* Server Component 传递数据给 Client Component */}
      <UserListClient initialUsers={users} />
      <SearchBar />
    </div>
  )
}

// Client Component - 处理交互
'use client'

function UserListClient({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState('')
  
  const filteredUsers = users.filter(user => 
    user.name.includes(search)
  )
  
  return (
    <div>
      <input 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="搜索用户..."
      />
      {filteredUsers.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}`}
            language="typescript"
            title="混合使用示例"
          />
          
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-3">混合使用的优势：</h3>
            <ul className="text-blue-700 text-sm space-y-2">
              <li>
                <strong>Server Component 获取数据：</strong> 减少客户端 JavaScript，提升首屏性能
              </li>
              <li>
                <strong>Client Component 处理交互：</strong> 提供丰富的用户体验
              </li>
              <li>
                <strong>数据传递：</strong> Server Component 可以将数据作为 props 传递给 Client Component
              </li>
              <li>
                <strong>代码分割：</strong> 自动优化，只加载需要的客户端代码
              </li>
            </ul>
          </div>
        </div>

        {/* 使用场景 */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="w-6 h-6 mr-2" />
            何时使用哪种组件？
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-900 mb-4 flex items-center">
                <ArrowRight className="w-5 h-5 mr-2" />
                使用 Server Component
              </h3>
              <ul className="text-green-700 text-sm space-y-2">
                <li>• 获取和显示数据</li>
                <li>• 访问数据库或文件系统</li>
                <li>• 处理敏感信息（API keys、tokens）</li>
                <li>• 使用大型依赖包（减少客户端包大小）</li>
                <li>• SEO 重要的内容</li>
                <li>• 静态内容展示</li>
                <li>• 需要服务端渲染的内容</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-4 flex items-center">
                <ArrowRight className="w-5 h-5 mr-2" />
                使用 Client Component
              </h3>
              <ul className="text-blue-700 text-sm space-y-2">
                <li>• 需要交互的功能（点击、输入、拖拽）</li>
                <li>• 使用 React Hooks（useState、useEffect）</li>
                <li>• 使用浏览器 API（localStorage、window）</li>
                <li>• 事件处理器（onClick、onChange）</li>
                <li>• 状态管理（Context、Redux）</li>
                <li>• 第三方库需要浏览器环境</li>
                <li>• 动画和过渡效果</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
