import Link from 'next/link'
import { ArrowLeft, Home, User, Settings, FileText } from 'lucide-react'

export default function RoutingDemoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/routing"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回路由学习
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">路由演示</h1>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">静态路由示例</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/"
              className="block p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center"
            >
              <Home className="w-8 h-8 mx-auto mb-3 text-blue-600" />
              <h3 className="font-semibold text-blue-900">首页</h3>
              <p className="text-blue-700 text-sm mt-2">路由: /</p>
            </Link>

            <Link
              href="/routing"
              className="block p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center"
            >
              <FileText className="w-8 h-8 mx-auto mb-3 text-green-600" />
              <h3 className="font-semibold text-green-900">路由学习</h3>
              <p className="text-green-700 text-sm mt-2">路由: /routing</p>
            </Link>

            <Link
              href="/routing/demo"
              className="block p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center"
            >
              <Settings className="w-8 h-8 mx-auto mb-3 text-purple-600" />
              <h3 className="font-semibold text-purple-900">当前页面</h3>
              <p className="text-purple-700 text-sm mt-2">路由: /routing/demo</p>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">当前页面信息</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">页面路径</h3>
            <div className="font-mono text-sm text-gray-700 bg-white p-3 rounded border">
              /routing/demo
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-6">文件位置</h3>
            <div className="font-mono text-sm text-gray-700 bg-white p-3 rounded border">
              src/app/routing/demo/page.tsx
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-6">路由层级</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <span className="w-4 h-4 bg-blue-500 rounded-full mr-3"></span>
                <span className="text-gray-700">根布局: app/layout.tsx</span>
              </div>
              <div className="flex items-center">
                <span className="w-4 h-4 bg-green-500 rounded-full mr-3"></span>
                <span className="text-gray-700">当前页面: app/routing/demo/page.tsx</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




