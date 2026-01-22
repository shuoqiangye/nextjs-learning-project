'use client'

import { useState } from 'react'
import CodeBlock from '@/components/CodeBlock'
import { Shield, Lock, User, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'user' | 'moderator'
}

export default function AuthPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  })
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')

  // 模拟用户数据
  const mockUsers: User[] = [
    { id: '1', email: 'admin@example.com', name: '管理员', role: 'admin' },
    { id: '2', email: 'user@example.com', name: '普通用户', role: 'user' },
    { id: '3', email: 'mod@example.com', name: '版主', role: 'moderator' }
  ]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // 模拟登录逻辑
    const user = mockUsers.find(u => u.email === loginForm.email)
    if (user && loginForm.password === 'password') {
      setCurrentUser(user)
      setIsLoggedIn(true)
    } else {
      alert('登录失败，请检查邮箱和密码')
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (registerForm.password !== registerForm.confirmPassword) {
      alert('密码不匹配')
      return
    }
    // 模拟注册逻辑
    const newUser: User = {
      id: Date.now().toString(),
      email: registerForm.email,
      name: registerForm.name,
      role: 'user'
    }
    setCurrentUser(newUser)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    setLoginForm({ email: '', password: '' })
    setRegisterForm({ name: '', email: '', password: '', confirmPassword: '' })
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800'
      case 'moderator': return 'bg-yellow-100 text-yellow-800'
      case 'user': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin': return '管理员'
      case 'moderator': return '版主'
      case 'user': return '普通用户'
      default: return '未知'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">用户认证系统</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Shield className="w-6 h-6 mr-2" />
            认证系统概述
          </h2>
          <p className="text-gray-600 mb-6">
            用户认证是现代Web应用的核心功能，Next.js提供了多种实现认证的方式。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">身份验证</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 用户登录/注册</li>
                <li>• 密码加密存储</li>
                <li>• JWT Token管理</li>
                <li>• 会话管理</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">权限控制</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• 基于角色的访问控制</li>
                <li>• 路由保护</li>
                <li>• API权限验证</li>
                <li>• 资源级权限</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">安全特性</h3>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• CSRF保护</li>
                <li>• XSS防护</li>
                <li>• 密码强度验证</li>
                <li>• 登录尝试限制</li>
              </ul>
            </div>
          </div>
        </div>

        {!isLoggedIn ? (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Lock className="w-6 h-6 mr-2" />
              登录/注册演示
            </h2>
            
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => setActiveTab('login')}
                className={`px-4 py-2 rounded transition-colors ${
                  activeTab === 'login' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                登录
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`px-4 py-2 rounded transition-colors ${
                  activeTab === 'register' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                注册
              </button>
            </div>

            {activeTab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱地址
                  </label>
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入邮箱"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    密码
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="请输入密码"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
                >
                  登录
                </button>
                <div className="text-sm text-gray-600">
                  <p>测试账号：</p>
                  <p>• admin@example.com / password (管理员)</p>
                  <p>• user@example.com / password (普通用户)</p>
                  <p>• mod@example.com / password (版主)</p>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    姓名
                  </label>
                  <input
                    type="text"
                    value={registerForm.name}
                    onChange={(e) => setRegisterForm({...registerForm, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入姓名"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱地址
                  </label>
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入邮箱"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    密码
                  </label>
                  <input
                    type="password"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入密码"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    确认密码
                  </label>
                  <input
                    type="password"
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请再次输入密码"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors"
                >
                  注册
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <User className="w-6 h-6 mr-2" />
              用户信息
            </h2>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{currentUser?.name}</h3>
                  <p className="text-gray-600">{currentUser?.email}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(currentUser?.role || '')}`}>
                  {getRoleName(currentUser?.role || '')}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>已登录</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>身份验证通过</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>权限验证通过</span>
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="mt-4 bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors"
              >
                退出登录
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">认证实现方案</h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">1. NextAuth.js 集成</h3>
              <CodeBlock
                code={`// pages/api/auth/[...nextauth].ts
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        // 验证用户凭据
        const user = await validateUser(credentials)
        if (user) {
          return { id: user.id, email: user.email, name: user.name }
        }
        return null
      }
    })
  ],
  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      session.user.role = token.role
      return session
    }
  }
})`}
                language="typescript"
                title="NextAuth.js 配置"
              />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">2. 路由保护</h3>
              <CodeBlock
                code={`// middleware.ts
import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // 中间件逻辑
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // 检查用户权限
        if (req.nextUrl.pathname.startsWith('/admin')) {
          return token?.role === 'admin'
        }
        return !!token
      }
    }
  }
)

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*']
}`}
                language="typescript"
                title="路由保护中间件"
              />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">3. 权限组件</h3>
              <CodeBlock
                code={`// components/ProtectedRoute.tsx
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: string
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/signin')
      return
    }

    if (requiredRole && session.user.role !== requiredRole) {
      router.push('/unauthorized')
      return
    }
  }, [session, status, router, requiredRole])

  if (status === 'loading') {
    return <div>加载中...</div>
  }

  if (!session) {
    return null
  }

  return <>{children}</>
}`}
                language="typescript"
                title="权限保护组件"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">最佳实践</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">安全措施</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 使用HTTPS传输</li>
                <li>• 密码加密存储</li>
                <li>• JWT Token过期机制</li>
                <li>• 防止暴力破解</li>
                <li>• 输入验证和清理</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">用户体验</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 记住登录状态</li>
                <li>• 自动登录功能</li>
                <li>• 友好的错误提示</li>
                <li>• 加载状态指示</li>
                <li>• 响应式设计</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




