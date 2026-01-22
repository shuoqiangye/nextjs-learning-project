import Link from 'next/link'
import { ArrowLeft, Home, User, Settings, BarChart3 } from 'lucide-react'

export default function NestedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/routing"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回路由学习
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">嵌套路由演示</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边栏导航 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">导航菜单</h2>
              <nav className="space-y-2">
                <Link
                  href="/routing/nested"
                  className="flex items-center p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Home className="w-4 h-4 mr-3" />
                  仪表板
                </Link>
                <Link
                  href="/routing/nested/profile"
                  className="flex items-center p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <User className="w-4 h-4 mr-3" />
                  个人资料
                </Link>
                <Link
                  href="/routing/nested/settings"
                  className="flex items-center p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Settings className="w-4 h-4 mr-3" />
                  设置
                </Link>
                <Link
                  href="/routing/nested/analytics"
                  className="flex items-center p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <BarChart3 className="w-4 h-4 mr-3" />
                  数据分析
                </Link>
              </nav>
            </div>
          </div>

          {/* 主内容区域 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




