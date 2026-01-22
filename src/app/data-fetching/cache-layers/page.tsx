import CodeBlock from '@/components/CodeBlock'
import { 
  Globe, 
  Server, 
  Database, 
  Zap, 
  Clock, 
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'

export default function CacheLayersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">HTTP请求缓存层详解</h1>

        {/* 缓存层架构图 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="w-6 h-6 mr-2" />
            缓存层架构
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center">
                <Globe className="w-5 h-5 text-blue-600 mr-3" />
                <span className="font-medium text-blue-900">浏览器缓存</span>
              </div>
              <div className="text-sm text-blue-700">
                <span className="font-medium">响应时间:</span> ~1ms
              </div>
            </div>
            
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center">
                <Zap className="w-5 h-5 text-green-600 mr-3" />
                <span className="font-medium text-green-900">CDN缓存</span>
              </div>
              <div className="text-sm text-green-700">
                <span className="font-medium">响应时间:</span> ~10-50ms
              </div>
            </div>
            
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center">
                <Server className="w-5 h-5 text-purple-600 mr-3" />
                <span className="font-medium text-purple-900">Next.js缓存</span>
              </div>
              <div className="text-sm text-purple-700">
                <span className="font-medium">响应时间:</span> ~1-10ms
              </div>
            </div>
            
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-center">
                <Database className="w-5 h-5 text-orange-600 mr-3" />
                <span className="font-medium text-orange-900">数据库缓存</span>
              </div>
              <div className="text-sm text-orange-700">
                <span className="font-medium">响应时间:</span> ~1-5ms
              </div>
            </div>
          </div>
        </div>

        {/* 缓存层详细说明 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* 浏览器缓存 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Globe className="w-5 h-5 mr-2 text-blue-600" />
              浏览器缓存
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>位置: 用户浏览器本地</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>存储: 内存 + 磁盘</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>响应时间: ~1ms</span>
              </div>
              <div className="flex items-center text-sm">
                <AlertCircle className="w-4 h-4 text-yellow-500 mr-2" />
                <span>存储空间有限</span>
              </div>
            </div>
            <CodeBlock
              code={`// 浏览器缓存控制
const response = await fetch('/api/data', {
  headers: {
    'Cache-Control': 'max-age=3600', // 1小时
    'ETag': 'etag-value'
  }
})`}
              language="typescript"
              title="浏览器缓存配置"
            />
          </div>

          {/* CDN缓存 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-green-600" />
              CDN缓存
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>位置: 全球边缘节点</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>存储: 分布式缓存</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>响应时间: ~10-50ms</span>
              </div>
              <div className="flex items-center text-sm">
                <AlertCircle className="w-4 h-4 text-yellow-500 mr-2" />
                <span>配置复杂，成本较高</span>
              </div>
            </div>
            <CodeBlock
              code={`// CDN缓存配置
const response = await fetch('https://cdn.example.com/api/data', {
  headers: {
    'Cache-Control': 'public, max-age=86400',
    'CDN-Cache-Control': 'max-age=3600'
  }
})`}
              language="typescript"
              title="CDN缓存配置"
            />
          </div>

          {/* Next.js缓存 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Server className="w-5 h-5 mr-2 text-purple-600" />
              Next.js缓存
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>位置: 应用服务器</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>存储: 内存 + 文件系统</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>响应时间: ~1-10ms</span>
              </div>
              <div className="flex items-center text-sm">
                <AlertCircle className="w-4 h-4 text-yellow-500 mr-2" />
                <span>服务器重启丢失</span>
              </div>
            </div>
            <CodeBlock
              code={`// Next.js数据缓存
const data = await fetch('/api/data', {
  cache: 'force-cache',
  next: { 
    revalidate: 3600,
    tags: ['posts']
  }
})`}
              language="typescript"
              title="Next.js缓存配置"
            />
          </div>

          {/* 数据库缓存 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Database className="w-5 h-5 mr-2 text-orange-600" />
              数据库缓存
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>位置: 数据库服务器</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>存储: 内存 + 磁盘</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>响应时间: ~1-5ms</span>
              </div>
              <div className="flex items-center text-sm">
                <AlertCircle className="w-4 h-4 text-yellow-500 mr-2" />
                <span>内存限制</span>
              </div>
            </div>
            <CodeBlock
              code={`// 数据库查询缓存
const users = db.prepare('SELECT * FROM users').all()
// SQLite自动缓存查询结果和索引`}
              language="typescript"
              title="数据库缓存示例"
            />
          </div>
        </div>

        {/* 请求流程演示 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Clock className="w-6 h-6 mr-2" />
            请求流程演示
          </h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">正常请求流程 (缓存未命中)</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div>1. 用户请求 → 检查浏览器缓存 ❌</div>
                <div>2. 浏览器请求 → 检查CDN缓存 ❌</div>
                <div>3. CDN请求 → 检查Next.js缓存 ❌</div>
                <div>4. Next.js请求 → 检查数据库缓存 ❌</div>
                <div>5. 数据库查询 → 返回数据 ✅</div>
                <div>6. 逐层缓存 → 返回给用户 ✅</div>
              </div>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">缓存命中流程</h4>
              <div className="space-y-2 text-sm text-green-700">
                <div>1. 用户请求 → 浏览器缓存命中 → 直接返回 ✅</div>
                <div>2. 用户请求 → CDN缓存命中 → 返回给浏览器 ✅</div>
                <div>3. 用户请求 → Next.js缓存命中 → 返回给CDN ✅</div>
                <div>4. 用户请求 → 数据库缓存命中 → 返回给Next.js ✅</div>
              </div>
            </div>
          </div>
        </div>

        {/* 性能对比表 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">性能对比表</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">缓存层</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">响应时间</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">存储位置</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">控制难度</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">成本</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">浏览器缓存</td>
                  <td className="border border-gray-300 px-4 py-2">~1ms</td>
                  <td className="border border-gray-300 px-4 py-2">本地</td>
                  <td className="border border-gray-300 px-4 py-2">中等</td>
                  <td className="border border-gray-300 px-4 py-2">免费</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">CDN缓存</td>
                  <td className="border border-gray-300 px-4 py-2">~10-50ms</td>
                  <td className="border border-gray-300 px-4 py-2">边缘节点</td>
                  <td className="border border-gray-300 px-4 py-2">高</td>
                  <td className="border border-gray-300 px-4 py-2">中等</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">Next.js缓存</td>
                  <td className="border border-gray-300 px-4 py-2">~1-10ms</td>
                  <td className="border border-gray-300 px-4 py-2">服务器</td>
                  <td className="border border-gray-300 px-4 py-2">低</td>
                  <td className="border border-gray-300 px-4 py-2">免费</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">数据库缓存</td>
                  <td className="border border-gray-300 px-4 py-2">~1-5ms</td>
                  <td className="border border-gray-300 px-4 py-2">数据库</td>
                  <td className="border border-gray-300 px-4 py-2">中等</td>
                  <td className="border border-gray-300 px-4 py-2">免费</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 实际应用示例 */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">实际应用示例</h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">电商网站缓存策略</h3>
              <CodeBlock
                code={`// 产品列表 - 多层缓存
export async function getProducts() {
  // 1. Next.js数据缓存 (1小时)
  const products = await fetch('/api/products', {
    next: { 
      revalidate: 3600,
      tags: ['products']
    }
  })
  
  // 2. 浏览器缓存 (30分钟)
  return new Response(JSON.stringify(products), {
    headers: {
      'Cache-Control': 'public, max-age=1800',
      'CDN-Cache-Control': 'max-age=3600'
    }
  })
}

// 用户购物车 - 不缓存
export async function getCart(userId: string) {
  const cart = await fetch(\`/api/cart/\${userId}\`, {
    cache: 'no-store' // 绕过所有缓存
  })
  return cart
}`}
                language="typescript"
                title="电商网站缓存策略"
              />
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">缓存失效策略</h3>
              <CodeBlock
                code={`// 标签缓存失效
import { revalidateTag } from 'next/cache'

export async function updatePost(id: string) {
  await updatePostInDatabase(id)
  revalidateTag('posts') // 清除相关缓存
}

// 路径缓存失效
import { revalidatePath } from 'next/cache'

export async function updateUser(id: string) {
  await updateUserInDatabase(id)
  revalidatePath(\`/users/\${id}\`) // 清除特定页面缓存
}`}
                language="typescript"
                title="缓存失效策略"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




