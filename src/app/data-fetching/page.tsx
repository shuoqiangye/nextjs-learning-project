import CodeBlock from '@/components/CodeBlock'
import { Zap, Database, Clock, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// 模拟数据获取函数
async function getServerSideData() {
  // 模拟API调用延迟
  await new Promise(resolve => setTimeout(resolve, 100))
  return {
    title: '服务端渲染数据',
    content: '这是在服务端获取的数据，每次请求都会重新获取。',
    timestamp: new Date().toISOString()
  }
}

async function getStaticData() {
  // 模拟静态数据
  return {
    title: '静态生成数据',
    content: '这是在构建时生成的数据，会被缓存。',
    timestamp: new Date().toISOString()
  }
}

// Server Component 示例
async function ServerDataComponent() {
  const data = await getServerSideData()
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <h3 className="font-semibold text-green-900 mb-2">Server Component 数据获取</h3>
      <p className="text-green-700 text-sm mb-2">{data.title}</p>
      <p className="text-green-700 text-sm mb-2">{data.content}</p>
      <p className="text-green-600 text-xs">获取时间: {data.timestamp}</p>
    </div>
  )
}

export default async function DataFetchingPage() {
  const staticData = await getStaticData()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">数据获取策略</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Zap className="w-6 h-6 mr-2" />
            数据获取方式对比
          </h2>
          <p className="text-gray-600 mb-6">
            Next.js 提供了多种数据获取策略，每种都有其特定的使用场景和性能特征。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                <Database className="w-5 h-5 mr-2" />
                SSR (Server-Side Rendering)
              </h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 每次请求时获取数据</li>
                <li>• 实时数据，最新内容</li>
                <li>• 适合动态内容</li>
                <li>• 响应时间较长</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2 flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                SSG (Static Site Generation)
              </h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• 构建时获取数据</li>
                <li>• 极快的加载速度</li>
                <li>• 适合静态内容</li>
                <li>• 需要重新构建更新</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2 flex items-center">
                <RefreshCw className="w-5 h-5 mr-2" />
                ISR (Incremental Static Regeneration)
              </h3>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• 结合SSG和SSR优势</li>
                <li>• 按需重新生成</li>
                <li>• 平衡性能和新鲜度</li>
                <li>• 适合频繁更新内容</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Database className="w-6 h-6 mr-2" />
            Server Components 数据获取
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">服务端数据获取</h3>
              <CodeBlock
                code={`// 在Server Component中直接获取数据
async function UserProfile({ userId }: { userId: string }) {
  // 直接使用fetch，无需useEffect
  const user = await fetch(\`/api/users/\${userId}\`)
  const data = await user.json()
  
  return (
    <div>
      <h2>{data.name}</h2>
      <p>{data.email}</p>
    </div>
  )
}`}
                language="typescript"
                title="Server Component数据获取"
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">实际示例</h3>
              <ServerDataComponent />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Clock className="w-6 h-6 mr-2" />
            缓存策略
          </h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">1. 无缓存 (no-store)</h3>
              <CodeBlock
                code={`// 每次请求都获取新数据
const data = await fetch('/api/data', {
  cache: 'no-store'
})`}
                language="typescript"
                title="无缓存策略"
              />
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">2. 强制缓存 (force-cache)</h3>
              <CodeBlock
                code={`// 缓存数据直到手动清除
const data = await fetch('/api/data', {
  cache: 'force-cache'
})`}
                language="typescript"
                title="强制缓存策略"
              />
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">3. 重新验证 (revalidate)</h3>
              <CodeBlock
                code={`// 每60秒重新验证一次
const data = await fetch('/api/data', {
  next: { revalidate: 60 }
})`}
                language="typescript"
                title="重新验证策略"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <RefreshCw className="w-6 h-6 mr-2" />
            并行数据获取
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">串行获取 (慢)</h3>
              <CodeBlock
                code={`// 串行获取 - 较慢
async function Dashboard() {
  const users = await fetch('/api/users')
  const posts = await fetch('/api/posts')
  const stats = await fetch('/api/stats')
  
  const usersData = await users.json()
  const postsData = await posts.json()
  const statsData = await stats.json()
  
  return (
    <div>
      <UserList users={usersData} />
      <PostList posts={postsData} />
      <Stats stats={statsData} />
    </div>
  )
}`}
                language="typescript"
                title="串行数据获取"
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">并行获取 (快)</h3>
              <CodeBlock
                code={`// 并行获取 - 更快
async function Dashboard() {
  const [users, posts, stats] = await Promise.all([
    fetch('/api/users'),
    fetch('/api/posts'),
    fetch('/api/stats')
  ])
  
  const [usersData, postsData, statsData] = await Promise.all([
    users.json(),
    posts.json(),
    stats.json()
  ])
  
  return (
    <div>
      <UserList users={usersData} />
      <PostList posts={postsData} />
      <Stats stats={statsData} />
    </div>
  )
}`}
                language="typescript"
                title="并行数据获取"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">流式渲染</h2>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">使用Suspense进行流式渲染</h3>
            <CodeBlock
              code={`import { Suspense } from 'react'

export default function Page() {
  return (
    <div>
      <h1>仪表板</h1>
      
      <Suspense fallback={<div>加载用户信息...</div>}>
        <UserProfile />
      </Suspense>
      
      <Suspense fallback={<div>加载文章列表...</div>}>
        <PostList />
      </Suspense>
      
      <Suspense fallback={<div>加载统计数据...</div>}>
        <Stats />
      </Suspense>
    </div>
  )
}`}
              language="typescript"
              title="流式渲染示例"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">实践练习</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/data-fetching/cache-demo"
                className="block p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
              >
                <h3 className="text-lg font-semibold text-purple-900 mb-2">缓存策略演示</h3>
                <p className="text-purple-700 text-sm mb-4">
                  实时查看不同缓存策略的效果对比
                </p>
                <div className="flex items-center text-purple-600">
                  <span className="text-sm font-medium">查看演示</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
              
              <Link
                href="/data-fetching/cache-layers"
                className="block p-6 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
              >
                <h3 className="text-lg font-semibold text-indigo-900 mb-2">缓存层详解</h3>
                <p className="text-indigo-700 text-sm mb-4">
                  深入了解HTTP请求中的各种缓存层
                </p>
                <div className="flex items-center text-indigo-600">
                  <span className="text-sm font-medium">查看详解</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>

              <Link
                href="/data-fetching/cdn-demo"
                className="block p-6 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
              >
                <h3 className="text-lg font-semibold text-orange-900 mb-2">CDN详解</h3>
                <p className="text-orange-700 text-sm mb-4">
                  了解内容分发网络的工作原理和配置
                </p>
                <div className="flex items-center text-orange-600">
                  <span className="text-sm font-medium">查看详解</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>

          </div>
        </div>
      </div>
    </div>
  )
}
