// Server Component - 无法实现计数器（演示限制）
export default function CounterServer() {
  // ❌ Server Component 不能使用 useState
  // ❌ Server Component 不能添加事件处理器
  // ❌ Server Component 不能使用浏览器 API
  
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
        <h3 className="font-semibold text-red-900">Server Component</h3>
        <span className="ml-2 text-xs bg-red-200 text-red-800 px-2 py-1 rounded">
          无法实现交互
        </span>
      </div>
      
      <div className="bg-white rounded p-4 border border-red-200">
        <p className="text-gray-700 mb-2">计数: 0</p>
        <button
          disabled
          className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed"
        >
          增加（不可用）
        </button>
      </div>
      
      <div className="mt-3 pt-3 border-t border-red-200">
        <p className="text-xs text-red-700">
          ❌ Server Component 不支持交互功能
          <br />
          ❌ 无法使用 useState、useEffect
          <br />
          ❌ 无法添加 onClick 等事件处理器
        </p>
      </div>
    </div>
  )
}
