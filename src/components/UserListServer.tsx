import { getAllUsers } from '@/lib/users'

// Server Component - 获取用户列表
export default async function UserListServer() {
  // 直接在服务端获取数据，无需 API 调用
  const users = getAllUsers()
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
        <h3 className="font-semibold text-green-900">Server Component</h3>
        <span className="ml-2 text-xs bg-green-200 text-green-800 px-2 py-1 rounded">
          服务端渲染
        </span>
      </div>
      
      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded p-3 border border-green-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-green-200">
        <p className="text-xs text-green-700">
          ✅ 数据在服务端获取，无需客户端 JavaScript
          <br />
          ✅ 首次渲染即包含数据，SEO 友好
          <br />
          ✅ 减少客户端包大小
        </p>
      </div>
    </div>
  )
}
