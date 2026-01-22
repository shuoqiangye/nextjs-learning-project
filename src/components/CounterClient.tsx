'use client'

import { useState } from 'react'

// Client Component - 实现计数器
export default function CounterClient() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
        <h3 className="font-semibold text-green-900">Client Component</h3>
        <span className="ml-2 text-xs bg-green-200 text-green-800 px-2 py-1 rounded">
          支持交互
        </span>
      </div>
      
      <div className="bg-white rounded p-4 border border-green-200">
        <p className="text-gray-700 mb-2">计数: {count}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
        >
          增加
        </button>
      </div>
      
      <div className="mt-3 pt-3 border-t border-green-200">
        <p className="text-xs text-green-700">
          ✅ 可以使用 useState 管理状态
          <br />
          ✅ 可以添加事件处理器
          <br />
          ✅ 支持所有 React Hooks
        </p>
      </div>
    </div>
  )
}
