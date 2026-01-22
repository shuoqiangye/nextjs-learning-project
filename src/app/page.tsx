import Link from 'next/link'
import { ArrowRight, Code, Database, Zap, Palette, Globe, Shield, Layers, Rocket, Box } from 'lucide-react'

export default function Home() {
  const features = [
    {
      title: 'App Router',
      description: '基于文件系统的路由，支持布局、嵌套路由和并行路由',
      icon: Layers,
      href: '/routing',
      color: 'bg-blue-500'
    },
    {
      title: 'Server Components',
      description: '服务端渲染组件，提升性能和SEO',
      icon: Database,
      href: '/server-components',
      color: 'bg-green-500'
    },
    {
      title: 'API Routes',
      description: '内置API路由，轻松创建后端接口',
      icon: Code,
      href: '/api-examples',
      color: 'bg-purple-500'
    },
    {
      title: 'Data Fetching',
      description: '多种数据获取方式：SSR、SSG、ISR',
      icon: Zap,
      href: '/data-fetching',
      color: 'bg-yellow-500'
    },
    {
      title: 'Styling',
      description: 'CSS Modules、Tailwind CSS、CSS-in-JS',
      icon: Palette,
      href: '/styling',
      color: 'bg-pink-500'
    },
    {
      title: 'Internationalization',
      description: '多语言支持和国际化',
      icon: Globe,
      href: '/i18n',
      color: 'bg-indigo-500'
    },
    {
      title: 'Authentication',
      description: '用户认证和授权',
      icon: Shield,
      href: '/auth',
      color: 'bg-red-500'
    },
    {
      title: 'Forms & Validation',
      description: '表单处理和验证',
      icon: Code,
      href: '/forms',
      color: 'bg-orange-500'
    },
    {
      title: 'useOptimistic',
      description: 'React 19 乐观更新 Hook，提升用户体验',
      icon: Rocket,
      href: '/optimistic',
      color: 'bg-teal-500'
    },
    {
      title: 'State Management',
      description: 'React 状态管理：useState、useReducer、Context API',
      icon: Box,
      href: '/state-management',
      color: 'bg-cyan-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Next.js 学习项目
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            这是一个全面的Next.js学习项目，展示了Next.js的各种特性和最佳实践。
            通过实际示例来学习App Router、Server Components、API Routes等核心概念。
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group block"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 h-full border border-gray-200 hover:border-gray-300">
                <div className={`inline-flex p-3 rounded-lg ${feature.color} text-white mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
                <div className="flex items-center mt-4 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">了解更多</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Start Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">快速开始</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">开发服务器</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                npm run dev
              </div>
              <p className="text-gray-600 mt-2 text-sm">
                启动开发服务器，访问 http://localhost:3000
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">构建生产版本</h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                npm run build
              </div>
              <p className="text-gray-600 mt-2 text-sm">
                构建优化后的生产版本
              </p>
            </div>
          </div>
        </div>

        {/* Project Structure */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">项目结构</h2>
          <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
            <div className="text-gray-600">nextjs-learning-project/</div>
            <div className="ml-4 text-gray-600">├── src/</div>
            <div className="ml-8 text-gray-600">├── app/</div>
            <div className="ml-12 text-gray-600">├── layout.tsx</div>
            <div className="ml-12 text-gray-600">├── page.tsx</div>
            <div className="ml-12 text-gray-600">├── globals.css</div>
            <div className="ml-8 text-gray-600">├── components/</div>
            <div className="ml-8 text-gray-600">├── lib/</div>
            <div className="ml-8 text-gray-600">└── types/</div>
            <div className="ml-4 text-gray-600">├── public/</div>
            <div className="ml-4 text-gray-600">├── package.json</div>
            <div className="ml-4 text-gray-600">└── next.config.ts</div>
          </div>
        </div>
      </div>
    </div>
  )
}
