'use client'

import { useState, useEffect } from 'react'
import { Loader2 } from 'lucide-react'

interface User {
  id: number
  name: string
  email: string
  role: string
}

// Client Component - 获取用户列表
export default function UserListClient() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch('/api/users')
        
        if (!response.ok) {
          throw new Error('获取用户失败')
        }
        
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : '未知错误')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center mb-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
          <h3 className="font-semibold text-blue-900">Client Component</h3>
          <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
            客户端渲染
          </span>
        </div>
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="ml-2 text-blue-700">加载中...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center mb-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
          <h3 className="font-semibold text-blue-900">Client Component</h3>
          <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
            客户端渲染
          </span>
        </div>
        <div className="bg-red-100 border border-red-300 rounded p-3">
          <p className="text-red-800 text-sm">错误: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
        <h3 className="font-semibold text-blue-900">Client Component</h3>
        <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
          客户端渲染
        </span>
      </div>
      
      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded p-3 border border-blue-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-blue-200">
        <p className="text-xs text-blue-700">
          ⚠️ 需要客户端 JavaScript 和 API 调用
          <br />
          ⚠️ 首次渲染为空，需要等待数据加载
          <br />
          ⚠️ 增加客户端包大小
        </p>
      </div>
    </div>
  )
}
