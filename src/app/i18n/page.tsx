'use client'

import { useState } from 'react'
import CodeBlock from '@/components/CodeBlock'
import { Globe, Languages, FileText, Settings } from 'lucide-react'

// 模拟多语言数据
const translations = {
  en: {
    title: 'Internationalization',
    description: 'Multi-language support and internationalization',
    welcome: 'Welcome to our application!',
    features: 'Features',
    language: 'Language',
    theme: 'Theme',
    settings: 'Settings',
    save: 'Save',
    cancel: 'Cancel',
    loading: 'Loading...',
    error: 'An error occurred',
    success: 'Operation completed successfully'
  },
  zh: {
    title: '国际化',
    description: '多语言支持和国际化',
    welcome: '欢迎使用我们的应用程序！',
    features: '功能特性',
    language: '语言',
    theme: '主题',
    settings: '设置',
    save: '保存',
    cancel: '取消',
    loading: '加载中...',
    error: '发生错误',
    success: '操作成功完成'
  },
  ja: {
    title: '国際化',
    description: '多言語サポートと国際化',
    welcome: 'アプリケーションへようこそ！',
    features: '機能',
    language: '言語',
    theme: 'テーマ',
    settings: '設定',
    save: '保存',
    cancel: 'キャンセル',
    loading: '読み込み中...',
    error: 'エラーが発生しました',
    success: '操作が正常に完了しました'
  }
}

export default function I18nPage() {
  const [currentLang, setCurrentLang] = useState<'en' | 'zh' | 'ja'>('zh')
  const t = translations[currentLang]

  const changeLanguage = (lang: 'en' | 'zh' | 'ja') => {
    setCurrentLang(lang)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">{t.title}</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="w-6 h-6 mr-2" />
            {t.description}
          </h2>
          <p className="text-gray-600 mb-6">
            Next.js 提供了强大的国际化支持，可以轻松实现多语言应用。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">路由国际化</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 基于路径的语言检测</li>
                <li>• 自动重定向</li>
                <li>• SEO友好的URL</li>
                <li>• 语言切换</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">内容本地化</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• 翻译文件管理</li>
                <li>• 动态内容翻译</li>
                <li>• 复数形式处理</li>
                <li>• 日期时间格式化</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">开发者体验</h3>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• TypeScript支持</li>
                <li>• 类型安全</li>
                <li>• 自动补全</li>
                <li>• 构建时检查</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Languages className="w-6 h-6 mr-2" />
            语言切换演示
          </h2>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">当前语言: {currentLang.toUpperCase()}</h3>
            
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => changeLanguage('en')}
                className={`px-4 py-2 rounded transition-colors ${
                  currentLang === 'en' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                English
              </button>
              <button
                onClick={() => changeLanguage('zh')}
                className={`px-4 py-2 rounded transition-colors ${
                  currentLang === 'zh' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                中文
              </button>
              <button
                onClick={() => changeLanguage('ja')}
                className={`px-4 py-2 rounded transition-colors ${
                  currentLang === 'ja' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                日本語
              </button>
            </div>
            
            <div className="bg-white p-4 rounded border">
              <h4 className="font-semibold text-gray-900 mb-2">{t.welcome}</h4>
              <p className="text-gray-600 text-sm mb-4">{t.description}</p>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600">
                  {t.save}
                </button>
                <button className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600">
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <FileText className="w-6 h-6 mr-2" />
            Next.js 国际化配置
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">1. next.config.js 配置</h3>
              <CodeBlock
                code={`// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'zh', 'ja'],
    defaultLocale: 'zh',
    localeDetection: true,
  },
}

module.exports = nextConfig`}
                language="javascript"
                title="Next.js 国际化配置"
              />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">2. 翻译文件结构</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">文件结构</h4>
                  <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm">
                    <div>public/</div>
                    <div className="ml-4">├── locales/</div>
                    <div className="ml-8">├── en/</div>
                    <div className="ml-12">├── common.json</div>
                    <div className="ml-12">└── pages.json</div>
                    <div className="ml-8">├── zh/</div>
                    <div className="ml-12">├── common.json</div>
                    <div className="ml-12">└── pages.json</div>
                    <div className="ml-8">└── ja/</div>
                    <div className="ml-12">├── common.json</div>
                    <div className="ml-12">└── pages.json</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">翻译文件示例</h4>
                  <CodeBlock
                    code={`// public/locales/zh/common.json
{
  "welcome": "欢迎使用我们的应用程序！",
  "features": "功能特性",
  "language": "语言",
  "settings": "设置",
  "save": "保存",
  "cancel": "取消"
}

// public/locales/en/common.json
{
  "welcome": "Welcome to our application!",
  "features": "Features",
  "language": "Language",
  "settings": "Settings",
  "save": "Save",
  "cancel": "Cancel"
}`}
                    language="json"
                    title="翻译文件示例"
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">3. 使用翻译</h3>
              <CodeBlock
                code={`import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'

export default function HomePage() {
  const { t } = useTranslation('common')
  const router = useRouter()
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('description')}</p>
      
      <div className="flex space-x-2">
        <button onClick={() => router.push('/', '/', { locale: 'en' })}>
          English
        </button>
        <button onClick={() => router.push('/', '/', { locale: 'zh' })}>
          中文
        </button>
        <button onClick={() => router.push('/', '/', { locale: 'ja' })}>
          日本語
        </button>
      </div>
    </div>
  )
}`}
                language="typescript"
                title="使用翻译示例"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Settings className="w-6 h-6 mr-2" />
            高级功能
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">动态导入</h3>
              <CodeBlock
                code={`// 动态导入翻译文件
const loadTranslations = async (locale: string) => {
  const translations = await import(\`../locales/\${locale}/common.json\`)
  return translations.default
}

// 在组件中使用
const [translations, setTranslations] = useState({})

useEffect(() => {
  loadTranslations(currentLang).then(setTranslations)
}, [currentLang])`}
                language="typescript"
                title="动态导入翻译"
              />
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">复数处理</h3>
              <CodeBlock
                code={`// 复数形式处理
const getPluralForm = (count: number, forms: string[]) => {
  if (count === 1) return forms[0]
  if (count > 1 && count < 5) return forms[1]
  return forms[2]
}

// 使用示例
const message = \`\${count} \${getPluralForm(count, [
  'item',      // 1 item
  'items',     // 2-4 items  
  'items'      // 5+ items
])}\``}
                language="typescript"
                title="复数处理示例"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">最佳实践</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">翻译管理</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 使用命名空间组织翻译</li>
                <li>• 保持翻译键的一致性</li>
                <li>• 使用工具检查缺失翻译</li>
                <li>• 考虑文化差异</li>
                <li>• 测试所有语言版本</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">性能优化</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 按需加载翻译文件</li>
                <li>• 使用CDN缓存翻译</li>
                <li>• 预加载默认语言</li>
                <li>• 压缩翻译文件</li>
                <li>• 使用服务端渲染</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




