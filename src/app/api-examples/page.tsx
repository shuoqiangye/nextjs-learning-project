'use client'

import { useState, useEffect } from 'react'
import CodeBlock from '@/components/CodeBlock'
import { Code, Database, Zap, Shield } from 'lucide-react'

interface User {
  id: number
  name: string
  email: string
  role: string
}

export default function ApiExamplesPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/users')
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('获取用户失败:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">API Routes</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Code className="w-6 h-6 mr-2" />
            什么是API Routes？
          </h2>
          <p className="text-gray-600 mb-6">
            Next.js的API Routes允许你在同一个项目中创建后端API端点，无需单独的后端服务器。
            每个API路由都是一个Node.js函数，可以处理HTTP请求并返回响应。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">优势</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 全栈开发</li>
                <li>• 类型安全</li>
                <li>• 自动部署</li>
                <li>• 内置中间件</li>
                <li>• 环境变量支持</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">支持的方法</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• GET</li>
                <li>• POST</li>
                <li>• PUT</li>
                <li>• DELETE</li>
                <li>• PATCH</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">特性</h3>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• 动态路由</li>
                <li>• 中间件支持</li>
                <li>• 错误处理</li>
                <li>• 类型检查</li>
                <li>• 缓存控制</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Database className="w-6 h-6 mr-2" />
            API路由结构
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">文件结构</h3>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div>app/</div>
                <div className="ml-4">├── api/</div>
                <div className="ml-8">├── users/</div>
                <div className="ml-12">├── route.ts</div>
                <div className="ml-12">└── [id]/</div>
                <div className="ml-16">└── route.ts</div>
                <div className="ml-8">└── posts/</div>
                <div className="ml-12">└── route.ts</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">路由映射</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-mono">/api/users</span>
                  <span className="text-gray-600">app/api/users/route.ts</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-mono">/api/users/123</span>
                  <span className="text-gray-600">app/api/users/[id]/route.ts</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-mono">/api/posts</span>
                  <span className="text-gray-600">app/api/posts/route.ts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Zap className="w-6 h-6 mr-2" />
            实际示例
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">用户管理API</h3>
              <CodeBlock
                code={`// app/api/users/route.ts
export async function GET() {
  return NextResponse.json(users)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  // 创建用户逻辑
  return NextResponse.json(newUser, { status: 201 })
}`}
                language="typescript"
                title="用户API示例"
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">动态路由API</h3>
              <CodeBlock
                code={`// app/api/users/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id)
  const user = users.find(u => u.id === id)
  return NextResponse.json(user)
}`}
                language="typescript"
                title="动态路由示例"
              />
            </div>
          </div>

          {/* 交互式演示 */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">API演示</h3>
            
            {/* 用户列表 */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">用户列表 (从 /api/users 获取)</h4>
              {loading ? (
                <div className="text-gray-500">加载中...</div>
              ) : (
                <div className="space-y-2">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                      <div>
                        <span className="font-medium">{user.name}</span>
                        <span className="text-gray-500 ml-2">({user.email})</span>
                        <span className="text-sm text-gray-400 ml-2">[{user.role}]</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Shield className="w-6 h-6 mr-2" />
            最佳实践
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">错误处理</h3>
              <CodeBlock
                code={`export async function GET() {
  try {
    const data = await fetchData()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}`}
                language="typescript"
                title="错误处理示例"
              />
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">输入验证</h3>
              <CodeBlock
                code={`export async function POST(request: NextRequest) {
  const body = await request.json()
  
  if (!body.name || !body.email) {
    return NextResponse.json(
      { error: '缺少必填字段' },
      { status: 400 }
    )
  }
  
  // 处理逻辑...
}`}
                language="typescript"
                title="输入验证示例"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
