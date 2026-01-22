'use client'

import React, { Suspense, useState, useTransition } from 'react'
import CodeBlock from '@/components/CodeBlock'
import { Clock, Database, RefreshCw, Zap, RotateCcw } from 'lucide-react'

// 从SQLite数据库获取不同缓存策略的数据
async function getNoCacheData() {
  const response = await fetch('/api/cache-demo?strategy=no-store', {
    cache: 'no-store'
  })
  if (!response.ok) {
    throw new Error('Failed to fetch no-cache data')
  }
  return response.json()
}

async function getForceCacheData() {
  const response = await fetch('/api/cache-demo?strategy=force-cache', {
    cache: 'force-cache'
  })
  if (!response.ok) {
    throw new Error('Failed to fetch force-cache data')
  }
  return response.json()
}

async function getRevalidateData() {
  const response = await fetch('/api/cache-demo?strategy=revalidate', {
    next: { revalidate: 60 }
  })
  if (!response.ok) {
    throw new Error('Failed to fetch revalidate data')
  }
  return response.json()
}

// 缓存策略组件
function NoCacheComponent({ refreshKey }: { refreshKey: number }) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    try {
      // no-store: 每次都重新请求
      const result = await getNoCacheData()
      setData(result)
    } catch (error) {
      console.error('获取数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 每次refreshKey变化都重新获取数据
  React.useEffect(() => {
    fetchData()
  }, [refreshKey])

  if (loading) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <RefreshCw className="w-5 h-5 text-red-600 mr-2 animate-spin" />
          <h3 className="font-semibold text-red-900">无缓存 (no-store)</h3>
        </div>
        <div className="animate-pulse">
          <div className="h-4 bg-red-200 rounded mb-2"></div>
          <div className="h-3 bg-red-200 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center mb-2">
        <RefreshCw className="w-5 h-5 text-red-600 mr-2" />
        <h3 className="font-semibold text-red-900">无缓存 (no-store)</h3>
      </div>
      <p className="text-red-700 text-sm mb-2">{data?.description}</p>
      <p className="text-red-600 text-xs">获取时间: {data?.timestamp}</p>
      <p className="text-red-500 text-xs mt-1">🔄 每次刷新都重新请求</p>
      {data?.users && (
        <div className="mt-2 text-xs">
          <p className="text-red-600">用户数: {data.users.length}</p>
          <p className="text-red-600">文章数: {data.posts?.length || 0}</p>
        </div>
      )}
    </div>
  )
}

function ForceCacheComponent({ refreshKey }: { refreshKey: number }) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isFirstLoad, setIsFirstLoad] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    try {
      // force-cache: 只在首次加载时请求，后续使用缓存
      if (isFirstLoad) {
        const result = await getForceCacheData()
        setData(result)
        setIsFirstLoad(false)
      } else {
        // 模拟从缓存返回，不重新请求
        setLoading(false)
        return
      }
    } catch (error) {
      console.error('获取数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchData()
  }, [refreshKey])

  if (loading && isFirstLoad) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <Database className="w-5 h-5 text-green-600 mr-2 animate-pulse" />
          <h3 className="font-semibold text-green-900">强制缓存 (force-cache)</h3>
        </div>
        <div className="animate-pulse">
          <div className="h-4 bg-green-200 rounded mb-2"></div>
          <div className="h-3 bg-green-200 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <div className="flex items-center mb-2">
        <Database className="w-5 h-5 text-green-600 mr-2" />
        <h3 className="font-semibold text-green-900">强制缓存 (force-cache)</h3>
      </div>
      <p className="text-green-700 text-sm mb-2">{data?.description}</p>
      <p className="text-green-600 text-xs">获取时间: {data?.timestamp}</p>
      <p className="text-green-500 text-xs mt-1">🚫 使用缓存，不重新请求</p>
      {data?.users && (
        <div className="mt-2 text-xs">
          <p className="text-green-600">用户数: {data.users.length}</p>
          <p className="text-green-600">文章数: {data.posts?.length || 0}</p>
        </div>
      )}
    </div>
  )
}

function RevalidateComponent({ refreshKey }: { refreshKey: number }) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [lastFetchTime, setLastFetchTime] = useState<number>(0)

  const fetchData = async () => {
    setLoading(true)
    try {
      const now = Date.now()
      const timeSinceLastFetch = now - lastFetchTime
      const cacheTime = 60 * 1000 // 60秒缓存时间

      // revalidate: 如果超过60秒才重新请求
      if (timeSinceLastFetch > cacheTime || lastFetchTime === 0) {
        const result = await getRevalidateData()
        setData(result)
        setLastFetchTime(now)
      } else {
        // 模拟从缓存返回，不重新请求
        setLoading(false)
        return
      }
    } catch (error) {
      console.error('获取数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchData()
  }, [refreshKey])

  const now = Date.now()
  const timeSinceLastFetch = now - lastFetchTime
  const cacheTime = 60 * 1000
  const isCacheValid = timeSinceLastFetch < cacheTime && lastFetchTime > 0

  if (loading && !isCacheValid) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <Clock className="w-5 h-5 text-blue-600 mr-2 animate-pulse" />
          <h3 className="font-semibold text-blue-900">重新验证 (revalidate)</h3>
        </div>
        <div className="animate-pulse">
          <div className="h-4 bg-blue-200 rounded mb-2"></div>
          <div className="h-3 bg-blue-200 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-center mb-2">
        <Clock className="w-5 h-5 text-blue-600 mr-2" />
        <h3 className="font-semibold text-blue-900">重新验证 (revalidate)</h3>
      </div>
      <p className="text-blue-700 text-sm mb-2">{data?.description}</p>
      <p className="text-blue-600 text-xs">获取时间: {data?.timestamp}</p>
      <p className="text-blue-500 text-xs mt-1">
        {isCacheValid ? '🚫 使用缓存，不重新请求' : '🔄 缓存过期，重新请求'}
      </p>
      {lastFetchTime > 0 && (
        <p className="text-blue-400 text-xs mt-1">
          缓存剩余: {Math.max(0, Math.round((cacheTime - timeSinceLastFetch) / 1000))}秒
        </p>
      )}
      {data?.users && (
        <div className="mt-2 text-xs">
          <p className="text-blue-600">用户数: {data.users.length}</p>
          <p className="text-blue-600">文章数: {data.posts?.length || 0}</p>
        </div>
      )}
    </div>
  )
}

export default function CacheDemoPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [isPending, startTransition] = useTransition()

  const handleRefresh = () => {
    startTransition(() => {
      setRefreshKey(prev => prev + 1)
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">缓存策略演示</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Zap className="w-6 h-6 mr-2" />
              实时缓存策略对比
            </h2>
            <button
              onClick={handleRefresh}
              disabled={isPending}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw className={`w-4 h-4 mr-2 ${isPending ? 'animate-spin' : ''}`} />
              {isPending ? '刷新中...' : '刷新请求'}
            </button>
          </div>
          <p className="text-gray-600 mb-6">
            下面的组件展示了不同缓存策略的实际效果。点击"刷新请求"按钮可以看到时间戳的变化，观察不同缓存策略的行为差异。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NoCacheComponent refreshKey={refreshKey} />
            <ForceCacheComponent refreshKey={refreshKey} />
            <RevalidateComponent refreshKey={refreshKey} />
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">💡 测试说明</h3>
            <ul className="text-blue-800 text-sm space-y-1">
              <li>• <strong>无缓存 (no-store)</strong>: 每次点击"刷新请求"都会从SQLite数据库重新获取数据，时间戳总是最新的</li>
              <li>• <strong>强制缓存 (force-cache)</strong>: 首次加载后，后续刷新时间戳不变，显示"使用缓存，不重新请求"</li>
              <li>• <strong>重新验证 (revalidate)</strong>: 模拟60秒缓存，60秒内使用缓存，超过60秒后重新请求数据库</li>
              <li>• 观察加载动画：无缓存组件总是显示加载，强制缓存只在首次显示加载，重新验证根据缓存状态显示</li>
              <li>• 每个组件都显示从数据库获取的真实用户数和文章数</li>
              <li>• 重新验证组件会显示缓存剩余时间，帮助理解缓存机制</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">缓存策略详解</h2>
          
          <div className="space-y-6">
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="font-semibold text-red-900 mb-2">1. 无缓存 (no-store)</h3>
              <CodeBlock
                code={`// 每次请求都获取新数据
const data = await fetch('/api/data', {
  cache: 'no-store'
})

// HTTP请求行为：
// 🔄 每次都会发起新的HTTP请求
// 🔄 绕过所有缓存层
// 🔄 直接访问数据源

// 适用场景：
// - 用户个人信息
// - 实时数据（股票价格、聊天消息）
// - 需要最新状态的数据

// 特点：
// ✅ 数据总是最新的
// ❌ 性能较差，每次都要请求
// ❌ 增加服务器负载
// ❌ 网络延迟影响用户体验`}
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
})

// HTTP请求行为：
// 🚫 首次请求后，后续请求不会发起HTTP请求
// 🚫 直接从内存/磁盘缓存返回数据
// 🚫 除非手动清除缓存，否则永远不重新请求

// 适用场景：
// - 静态配置信息
// - 不经常变化的数据
// - 第三方API数据（有缓存控制）

// 特点：
// ✅ 性能极佳（无网络延迟）
// ✅ 减少服务器请求
// ✅ 离线也能访问缓存数据
// ❌ 数据可能过时
// ❌ 需要手动清除缓存`}
                language="typescript"
                title="强制缓存策略"
              />
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">3. 重新验证 (revalidate)</h3>
              <CodeBlock
                code={`// 每60秒重新验证一次
const data = await fetch('/api/data', {
  next: { revalidate: 60 }
})

// HTTP请求行为：
// 🔄 首次请求：发起HTTP请求并缓存结果
// 🚫 60秒内：直接从缓存返回，不发起HTTP请求
// 🔄 60秒后：发起HTTP请求更新缓存
// 🔄 后台更新：用户看到旧数据，后台获取新数据

// 适用场景：
// - 博客文章
// - 产品信息
// - 定期更新的内容

// 特点：
// ✅ 平衡性能和新鲜度
// ✅ 自动管理缓存
// ✅ 可配置时间间隔
// ✅ 后台更新不影响用户体验`}
                language="typescript"
                title="重新验证策略"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">HTTP请求行为对比</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">缓存策略</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">首次请求</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">缓存期内</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">缓存过期后</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">网络请求</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">no-store</td>
                  <td className="border border-gray-300 px-4 py-2">🔄 HTTP请求</td>
                  <td className="border border-gray-300 px-4 py-2">🔄 HTTP请求</td>
                  <td className="border border-gray-300 px-4 py-2">🔄 HTTP请求</td>
                  <td className="border border-gray-300 px-4 py-2 text-red-600">每次都请求</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">force-cache</td>
                  <td className="border border-gray-300 px-4 py-2">🔄 HTTP请求</td>
                  <td className="border border-gray-300 px-4 py-2">🚫 缓存返回</td>
                  <td className="border border-gray-300 px-4 py-2">🚫 缓存返回</td>
                  <td className="border border-gray-300 px-4 py-2 text-green-600">仅首次请求</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">revalidate (60s)</td>
                  <td className="border border-gray-300 px-4 py-2">🔄 HTTP请求</td>
                  <td className="border border-gray-300 px-4 py-2">🚫 缓存返回</td>
                  <td className="border border-gray-300 px-4 py-2">🔄 HTTP请求</td>
                  <td className="border border-gray-300 px-4 py-2 text-blue-600">定时请求</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-900 mb-2">💡 关键理解</h3>
            <ul className="text-yellow-800 text-sm space-y-1">
              <li>• <strong>no-store</strong>: 每次都是真实的网络请求，绕过所有缓存</li>
              <li>• <strong>force-cache</strong>: 首次请求后，后续请求直接从内存/磁盘返回</li>
              <li>• <strong>revalidate</strong>: 智能缓存，在指定时间后自动重新请求</li>
              <li>• 缓存命中时，响应时间接近0ms（无网络延迟）</li>
              <li>• 缓存未命中时，需要完整的网络请求时间</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">高级缓存策略</h2>
          
          <div className="space-y-6">
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">标签缓存 (tags)</h3>
              <CodeBlock
                code={`// 使用标签管理缓存
const data = await fetch('/api/posts', {
  next: { 
    revalidate: 3600, // 1小时
    tags: ['posts', 'content']
  }
})

// HTTP请求行为：
// 🔄 首次请求：发起HTTP请求并缓存结果
// 🚫 1小时内：直接从缓存返回，不发起HTTP请求
// 🔄 1小时后：发起HTTP请求更新缓存
// 🔄 手动清除：revalidateTag() 立即清除缓存，下次请求重新获取

// 手动清除特定标签的缓存
import { revalidateTag } from 'next/cache'

// 当文章更新时，清除相关缓存
export async function updatePost(id: string) {
  // 更新文章...
  await updatePostInDatabase(id)
  
  // 清除相关缓存 - 下次请求会重新发起HTTP请求
  revalidateTag('posts')
  revalidateTag('content')
}`}
                language="typescript"
                title="标签缓存策略"
              />
            </div>
            
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2">路径缓存 (paths)</h3>
              <CodeBlock
                code={`// 清除特定路径的缓存
import { revalidatePath } from 'next/cache'

export async function updatePost(id: string) {
  // 更新文章...
  await updatePostInDatabase(id)
  
  // HTTP请求行为：
  // 🔄 revalidatePath() 立即清除指定路径的缓存
  // 🔄 下次访问该路径时，会重新发起HTTP请求
  // 🔄 不影响其他路径的缓存状态
  
  // 清除特定路径的缓存
  revalidatePath('/posts')        // 清除 /posts 页面缓存
  revalidatePath(\`/posts/\${id}\`) // 清除具体文章页面缓存
  
  // 或者清除所有缓存
  revalidatePath('/', 'layout')   // 清除整个应用的缓存
}`}
                language="typescript"
                title="路径缓存策略"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">最佳实践</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">选择策略的原则</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 实时数据 → no-store</li>
                <li>• 静态数据 → force-cache</li>
                <li>• 半静态数据 → revalidate</li>
                <li>• 用户特定数据 → no-store</li>
                <li>• 公共数据 → revalidate</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">性能优化建议</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 合理设置 revalidate 时间</li>
                <li>• 使用标签管理复杂缓存</li>
                <li>• 避免过度缓存用户数据</li>
                <li>• 监控缓存命中率</li>
                <li>• 定期清理无用缓存</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
