'use client'

import { useState } from 'react'
import CodeBlock from '@/components/CodeBlock'
import { Palette, Layers, Smartphone, Monitor, Tablet } from 'lucide-react'

// CSS Modules 示例组件
import styles from './styles.module.css'

export default function StylingPage() {
  const [activeTab, setActiveTab] = useState('tailwind')

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">样式系统</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Palette className="w-6 h-6 mr-2" />
            样式方案对比
          </h2>
          <p className="text-gray-600 mb-6">
            Next.js 支持多种样式方案，每种都有其特定的优势和适用场景。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Tailwind CSS</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 实用优先的CSS框架</li>
                <li>• 快速开发</li>
                <li>• 高度可定制</li>
                <li>• 小包体积</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">CSS Modules</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• 局部作用域</li>
                <li>• 避免样式冲突</li>
                <li>• 类型安全</li>
                <li>• 易于维护</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">CSS-in-JS</h3>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• 动态样式</li>
                <li>• 组件化样式</li>
                <li>• 主题支持</li>
                <li>• 运行时优化</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Layers className="w-6 h-6 mr-2" />
            Tailwind CSS 实践
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">基础样式类</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">颜色和背景</h4>
                  <div className="space-y-2">
                    <div className="bg-blue-500 text-white p-2 rounded">bg-blue-500 text-white</div>
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded">渐变背景</div>
                    <div className="bg-gray-100 text-gray-800 p-2 rounded border border-gray-300">边框样式</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">间距和尺寸</h4>
                  <div className="space-y-2">
                    <div className="p-4 bg-yellow-100 rounded">padding: 1rem</div>
                    <div className="m-4 p-2 bg-green-100 rounded">margin: 1rem</div>
                    <div className="w-full h-8 bg-red-100 rounded">w-full h-8</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">响应式设计</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-100 p-4 rounded text-center">
                  <Smartphone className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">移动端</p>
                  <p className="text-xs text-gray-600">默认样式</p>
                </div>
                <div className="bg-green-100 p-4 rounded text-center md:bg-yellow-100">
                  <Tablet className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">平板端</p>
                  <p className="text-xs text-gray-600">md: 前缀</p>
                </div>
                <div className="bg-purple-100 p-4 rounded text-center lg:bg-pink-100">
                  <Monitor className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">桌面端</p>
                  <p className="text-xs text-gray-600">lg: 前缀</p>
                </div>
              </div>
              
              <CodeBlock
                code={`// 响应式设计示例
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div className="bg-blue-100 p-4 rounded">
    移动端: 1列
  </div>
  <div className="bg-green-100 p-4 rounded md:bg-yellow-100">
    平板端: 2列
  </div>
  <div className="bg-purple-100 p-4 rounded lg:bg-pink-100">
    桌面端: 3列
  </div>
</div>`}
                language="jsx"
                title="响应式设计代码"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">CSS Modules 实践</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">CSS Modules 示例</h3>
              <CodeBlock
                code={`/* styles.module.css */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1rem;
}

.title {
  color: #1f2937;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.button {
  background: #3b82f6;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.button:hover {
  background: #2563eb;
}`}
                language="css"
                title="CSS Modules 样式文件"
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">组件使用</h3>
              <CodeBlock
                code={`import styles from './styles.module.css'

export default function Card() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>CSS Modules 示例</h2>
        <p>这是一个使用CSS Modules的组件</p>
        <button className={styles.button}>
          点击按钮
        </button>
      </div>
    </div>
  )
}`}
                language="typescript"
                title="CSS Modules 组件"
              />
            </div>
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">实际效果</h3>
            <div className={styles.container}>
              <div className={styles.card}>
                <h2 className={styles.title}>CSS Modules 示例</h2>
                <p>这是一个使用CSS Modules的组件，样式被局部作用域化，不会影响其他组件。</p>
                <button className={styles.button}>
                  点击按钮
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">动态样式</h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">条件样式</h3>
              <CodeBlock
                code={`// 条件样式示例
export default function Button({ variant, size, disabled }) {
  const baseClasses = 'font-medium rounded transition-colors'
  
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  }
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  }
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''
  
  return (
    <button 
      className={\`\${baseClasses} \${variantClasses[variant]} \${sizeClasses[size]} \${disabledClasses}\`}
      disabled={disabled}
    >
      按钮
    </button>
  )
}`}
                language="typescript"
                title="条件样式示例"
              />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">动态主题</h3>
              <CodeBlock
                code={`// 动态主题示例
export default function ThemeToggle() {
  const [theme, setTheme] = useState('light')
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }
  
  return (
    <div className={\`min-h-screen \${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}\`}>
      <button 
        onClick={toggleTheme}
        className={\`px-4 py-2 rounded \${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}\`}
      >
        切换到 {\`\${theme === 'light' ? '深色' : '浅色'}\`} 主题
      </button>
    </div>
  )
}`}
                language="typescript"
                title="动态主题示例"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">最佳实践</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">样式组织</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 使用Tailwind进行快速原型</li>
                <li>• CSS Modules用于复杂组件</li>
                <li>• 全局样式放在globals.css</li>
                <li>• 组件样式就近维护</li>
                <li>• 使用CSS变量管理主题</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">性能优化</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 启用Tailwind的JIT模式</li>
                <li>• 使用purgeCSS移除未使用样式</li>
                <li>• 避免内联样式</li>
                <li>• 合理使用CSS-in-JS</li>
                <li>• 预加载关键CSS</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




