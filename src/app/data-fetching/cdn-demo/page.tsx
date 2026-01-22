import CodeBlock from '@/components/CodeBlock'
import { 
  Globe, 
  Server, 
  Zap, 
  Clock, 
  MapPin,
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertCircle,
  Users,
  TrendingUp
} from 'lucide-react'

export default function CDNDemoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">CDN（内容分发网络）详解</h1>

        {/* CDN基本概念 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="w-6 h-6 mr-2" />
            什么是CDN？
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">CDN基本概念</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span><strong>全称</strong>: Content Delivery Network（内容分发网络）</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span><strong>作用</strong>: 将内容缓存到离用户更近的地方</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span><strong>优势</strong>: 显著提升访问速度和用户体验</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span><strong>原理</strong>: 全球分布式服务器网络</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">CDN工作原理</h3>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="font-medium text-blue-900">1. 用户请求</div>
                  <div className="text-blue-700">用户访问网站内容</div>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="font-medium text-green-900">2. CDN节点</div>
                  <div className="text-green-700">选择离用户最近的节点</div>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="font-medium text-purple-900">3. 缓存检查</div>
                  <div className="text-purple-700">检查节点是否有缓存内容</div>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="font-medium text-orange-900">4. 返回内容</div>
                  <div className="text-orange-700">直接返回或回源获取</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CDN架构图 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Server className="w-6 h-6 mr-2" />
            CDN架构
          </h2>
          
          <div className="space-y-6">
            {/* 用户层 */}
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-lg">
                <Users className="w-5 h-5 mr-2 text-blue-600" />
                <span className="font-medium text-blue-900">全球用户</span>
              </div>
            </div>
            
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            
            {/* CDN边缘节点 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="font-medium text-green-900">北京节点</div>
                <div className="text-sm text-green-700">延迟: 10ms</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="font-medium text-green-900">上海节点</div>
                <div className="text-sm text-green-700">延迟: 15ms</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="font-medium text-green-900">广州节点</div>
                <div className="text-sm text-green-700">延迟: 20ms</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="font-medium text-green-900">深圳节点</div>
                <div className="text-sm text-green-700">延迟: 25ms</div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            
            {/* 源服务器 */}
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-lg">
                <Server className="w-5 h-5 mr-2 text-purple-600" />
                <span className="font-medium text-purple-900">源服务器</span>
              </div>
            </div>
          </div>
        </div>

        {/* CDN vs 传统服务器对比 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2" />
            CDN vs 传统服务器
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">对比项</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">传统服务器</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">CDN</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">服务器位置</td>
                  <td className="border border-gray-300 px-4 py-2">单一数据中心</td>
                  <td className="border border-gray-300 px-4 py-2">全球多个节点</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">响应时间</td>
                  <td className="border border-gray-300 px-4 py-2 text-red-600">100-500ms</td>
                  <td className="border border-gray-300 px-4 py-2 text-green-600">10-50ms</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">可用性</td>
                  <td className="border border-gray-300 px-4 py-2 text-red-600">单点故障</td>
                  <td className="border border-gray-300 px-4 py-2 text-green-600">高可用性</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">带宽成本</td>
                  <td className="border border-gray-300 px-4 py-2 text-red-600">高</td>
                  <td className="border border-gray-300 px-4 py-2 text-green-600">低</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 font-medium">扩展性</td>
                  <td className="border border-gray-300 px-4 py-2 text-red-600">有限</td>
                  <td className="border border-gray-300 px-4 py-2 text-green-600">无限</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CDN类型 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* 静态内容CDN */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-blue-600" />
              静态内容CDN
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>适用: 图片、CSS、JS、视频</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>缓存时间: 30天</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>命中率: 95%+</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>示例: Cloudflare, AWS CloudFront</span>
              </div>
            </div>
            <CodeBlock
              code={`// 静态内容CDN配置
const staticCDN = {
  content: ['images', 'css', 'js'],
  cacheTime: '30天',
  hitRate: '95%+'
}`}
              language="typescript"
              title="静态CDN配置"
            />
          </div>

          {/* 动态内容CDN */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-green-600" />
              动态内容CDN
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>适用: API响应、实时数据</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>缓存时间: 1-60秒</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>命中率: 60-80%</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>示例: Vercel Edge, Cloudflare Workers</span>
              </div>
            </div>
            <CodeBlock
              code={`// 动态内容CDN配置
const dynamicCDN = {
  content: ['api', 'real-time-data'],
  cacheTime: '1-60秒',
  hitRate: '60-80%'
}`}
              language="typescript"
              title="动态CDN配置"
            />
          </div>

          {/* 视频CDN */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Globe className="w-5 h-5 mr-2 text-purple-600" />
              视频CDN
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>适用: 直播、点播视频</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>缓存时间: 30天</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>特性: 自适应码率</span>
              </div>
              <div className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                <span>示例: AWS CloudFront, Azure Media</span>
              </div>
            </div>
            <CodeBlock
              code={`// 视频CDN配置
const videoCDN = {
  content: ['live-streaming', 'video-on-demand'],
  features: ['adaptive-bitrate'],
  cacheTime: '30天'
}`}
              language="typescript"
              title="视频CDN配置"
            />
          </div>
        </div>

        {/* 主流CDN服务商 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">主流CDN服务商</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Cloudflare */}
            <div className="p-6 bg-orange-50 rounded-lg border border-orange-200">
              <h3 className="text-lg font-semibold text-orange-900 mb-3">Cloudflare</h3>
              <div className="space-y-2 text-sm text-orange-700">
                <div>• 免费套餐可用</div>
                <div>• 全球200+节点</div>
                <div>• DDoS防护</div>
                <div>• SSL证书</div>
                <div>• 适合中小型网站</div>
              </div>
            </div>
            
            {/* AWS CloudFront */}
            <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">AWS CloudFront</h3>
              <div className="space-y-2 text-sm text-blue-700">
                <div>• 与AWS生态集成</div>
                <div>• 全球400+节点</div>
                <div>• Lambda@Edge</div>
                <div>• 实时日志</div>
                <div>• 适合企业级应用</div>
              </div>
            </div>
            
            {/* Vercel Edge */}
            <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">Vercel Edge</h3>
              <div className="space-y-2 text-sm text-purple-700">
                <div>• Next.js优化</div>
                <div>• 边缘函数</div>
                <div>• 自动优化</div>
                <div>• 全球部署</div>
                <div>• 适合JAMstack</div>
              </div>
            </div>
          </div>
        </div>

        {/* 实际配置示例 */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">实际配置示例</h2>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Next.js + Vercel CDN</h3>
              <CodeBlock
                code={`// next.config.js
module.exports = {
  // 启用CDN优化
  images: {
    domains: ['cdn.example.com'],
    formats: ['image/webp', 'image/avif']
  },
  
  // 静态资源CDN
  assetPrefix: process.env.NODE_ENV === 'production' 
    ? 'https://cdn.example.com' 
    : '',
    
  // 缓存配置
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400'
          }
        ]
      }
    ]
  }
}`}
                language="typescript"
                title="Next.js CDN配置"
              />
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">API响应CDN配置</h3>
              <CodeBlock
                code={`// API路由CDN配置
export async function GET() {
  const data = await fetchData()
  
  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'CDN-Cache-Control': 'max-age=86400',
      'Vary': 'Accept-Encoding'
    }
  })
}`}
                language="typescript"
                title="API CDN配置"
              />
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">边缘计算示例</h3>
              <CodeBlock
                code={`// Vercel Edge Functions
export const config = {
  runtime: 'edge'
}

export default function handler(req) {
  // 在边缘节点执行
  return new Response('Hello from edge!')
}`}
                language="typescript"
                title="边缘函数"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




