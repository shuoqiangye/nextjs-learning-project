import Link from 'next/link'
import { ArrowRight, Folder, File, Layers, GitBranch } from 'lucide-react'
import CodeBlock from '@/components/CodeBlock'

export default function RoutingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">App Router 路由系统</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">文件系统路由</h2>
          <p className="text-gray-600 mb-6">
            Next.js 13+ 使用基于文件系统的路由，每个文件夹代表一个路由段，每个 page.tsx 文件代表一个路由。
          </p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Folder className="w-5 h-5 mr-2" />
              路由结构示例
            </h3>
            <div className="font-mono text-sm text-gray-700">
              <div>app/</div>
              <div className="ml-4">├── page.tsx          # /</div>
              <div className="ml-4">├── about/</div>
              <div className="ml-8">└── page.tsx      # /about</div>
              <div className="ml-4">├── blog/</div>
              <div className="ml-8">├── page.tsx      # /blog</div>
              <div className="ml-8">└── [slug]/</div>
              <div className="ml-12">└── page.tsx  # /blog/[slug]</div>
              <div className="ml-4">└── api/</div>
              <div className="ml-8">└── users/</div>
              <div className="ml-12">└── route.ts   # /api/users</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">静态路由</h4>
              <p className="text-blue-700 text-sm mb-4">
                直接创建文件夹和 page.tsx 文件
              </p>
              <CodeBlock
                code={`// app/about/page.tsx
export default function AboutPage() {
  return <h1>关于我们</h1>
}`}
                language="typescript"
                title="静态路由示例"
              />
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">动态路由</h4>
              <p className="text-green-700 text-sm mb-4">
                使用方括号 [param] 创建动态路由
              </p>
              <CodeBlock
                code={`// app/blog/[slug]/page.tsx
export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>博客文章: {params.slug}</h1>
}`}
                language="typescript"
                title="动态路由示例"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Layers className="w-6 h-6 mr-2" />
            布局和嵌套路由
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">布局文件</h3>
              <p className="text-gray-600 mb-4">
                layout.tsx 文件为路由段及其子路由提供共享UI
              </p>
              <CodeBlock
                code={`// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="dashboard-layout">
      <nav>Dashboard 导航</nav>
      <main>{children}</main>
    </div>
  )
}`}
                language="typescript"
                title="布局文件示例"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">嵌套路由</h3>
              <p className="text-gray-600 mb-4">
                文件夹嵌套创建嵌套路由结构
              </p>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div>app/dashboard/</div>
                <div className="ml-4">├── layout.tsx</div>
                <div className="ml-4">├── page.tsx</div>
                <div className="ml-4">├── settings/</div>
                <div className="ml-8">└── page.tsx</div>
                <div className="ml-4">└── profile/</div>
                <div className="ml-8">└── page.tsx</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <GitBranch className="w-6 h-6 mr-2" />
            特殊文件
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">loading.tsx</h4>
              <p className="text-purple-700 text-sm mb-4">
                创建加载UI
              </p>
              <CodeBlock
                code={`// app/dashboard/loading.tsx
export default function Loading() {
  return <div>加载中...</div>
}`}
                language="typescript"
                title="加载组件"
              />
            </div>

            <div className="bg-orange-50 p-6 rounded-lg">
              <h4 className="font-semibold text-orange-900 mb-2">error.tsx</h4>
              <p className="text-orange-700 text-sm mb-4">
                错误边界处理
              </p>
              <CodeBlock
                code={`// app/dashboard/error.tsx
'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div>
      <h2>出错了!</h2>
      <button onClick={reset}>重试</button>
    </div>
  )
}`}
                language="typescript"
                title="错误组件"
              />
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h4 className="font-semibold text-red-900 mb-2">not-found.tsx</h4>
              <p className="text-red-700 text-sm mb-4">
                404页面
              </p>
              <CodeBlock
                code={`// app/not-found.tsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h2>页面未找到</h2>
      <Link href="/">返回首页</Link>
    </div>
  )
}`}
                language="typescript"
                title="404页面"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">实践练习</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/routing/demo"
              className="block p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <h3 className="text-lg font-semibold text-blue-900 mb-2">路由演示</h3>
              <p className="text-blue-700 text-sm mb-4">
                查看实际的路由示例和导航
              </p>
              <div className="flex items-center text-blue-600">
                <span className="text-sm font-medium">查看演示</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>

            <Link
              href="/routing/nested"
              className="block p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <h3 className="text-lg font-semibold text-green-900 mb-2">嵌套路由</h3>
              <p className="text-green-700 text-sm mb-4">
                体验嵌套路由和布局
              </p>
              <div className="flex items-center text-green-600">
                <span className="text-sm font-medium">查看演示</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}




