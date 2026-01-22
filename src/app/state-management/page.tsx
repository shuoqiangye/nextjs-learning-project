'use client'

import { useState, useReducer, createContext, useContext, useCallback } from 'react'
import { Provider } from 'react-redux'
import { store } from '@/store/reduxStore'
import { useAppDispatch, useAppSelector } from '@/store/reduxStore'
import { increment, decrement, incrementByAmount, reset } from '@/store/reduxStore'
import { useCounterStore } from '@/store/zustandStore'
import CodeBlock from '@/components/CodeBlock'
import { Database, Zap, Layers, ShoppingCart, User, Settings, Package } from 'lucide-react'

// ==================== 1. useState 示例 ====================
function CounterExample() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">1. useState - 计数器</h3>
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          -1
        </button>
        <span className="text-2xl font-bold text-gray-900 min-w-[60px] text-center">
          {count}
        </span>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          +1
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          重置
        </button>
      </div>
      <CodeBlock
        code={`import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>计数: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
      <button onClick={() => setCount(count - 1)}>减少</button>
      <button onClick={() => setCount(0)}>重置</button>
    </div>
  )
}`}
        language="typescript"
        title="useState 示例"
      />
    </div>
  )
}

// ==================== 2. useReducer 示例 ====================
type Todo = {
  id: number
  text: string
  completed: boolean
}

type TodoAction =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }
  | { type: 'CLEAR' }

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          id: Date.now(),
          text: action.text,
          completed: false
        }
      ]
    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      )
    case 'DELETE':
      return state.filter(todo => todo.id !== action.id)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

function TodoListExample() {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [input, setInput] = useState('')

  const handleAdd = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD', text: input })
      setInput('')
    }
  }

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">2. useReducer - 待办事项</h3>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="输入待办事项..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          添加
        </button>
        <button
          onClick={() => dispatch({ type: 'CLEAR' })}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          清空
        </button>
      </div>

      <div className="space-y-2 mb-4">
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center py-4">暂无待办事项</p>
        ) : (
          todos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded border border-gray-200"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                className="w-5 h-5"
              />
              <span
                className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'DELETE', id: todo.id })}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
              >
                删除
              </button>
            </div>
          ))
        )}
      </div>

      <CodeBlock
        code={`import { useReducer } from 'react'

type Todo = {
  id: number
  text: string
  completed: boolean
}

type TodoAction =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [...state, {
        id: Date.now(),
        text: action.text,
        completed: false
      }]
    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    case 'DELETE':
      return state.filter(todo => todo.id !== action.id)
    default:
      return state
  }
}

function TodoList() {
  const [todos, dispatch] = useReducer(todoReducer, [])

  return (
    <div>
      <button onClick={() => dispatch({ type: 'ADD', text: '新任务' })}>
        添加
      </button>
      {todos.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
          />
          <span>{todo.text}</span>
          <button onClick={() => dispatch({ type: 'DELETE', id: todo.id })}>
            删除
          </button>
        </div>
      ))}
    </div>
  )
}`}
        language="typescript"
        title="useReducer 示例"
      />
    </div>
  )
}

// ==================== 3. Context API 示例 ====================
interface ThemeContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

function ThemeExample() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">3. Context API - 主题切换</h3>
      
      <div className={`p-6 rounded-lg mb-4 transition-colors ${
        theme === 'light' 
          ? 'bg-gray-100 text-gray-900' 
          : 'bg-gray-800 text-white'
      }`}>
        <p className="text-lg font-semibold mb-2">当前主题: {theme === 'light' ? '浅色' : '深色'}</p>
        <p className="text-sm">
          {theme === 'light' 
            ? '这是一个浅色主题的示例内容区域' 
            : '这是一个深色主题的示例内容区域'}
        </p>
      </div>

      <button
        onClick={toggleTheme}
        className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        切换主题 ({theme === 'light' ? '切换到深色' : '切换到浅色'})
      </button>

      <CodeBlock
        code={`import { createContext, useContext, useState, useCallback } from 'react'

// 1. 创建 Context
interface ThemeContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// 2. 创建 Provider
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// 3. 创建自定义 Hook
function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// 4. 使用
function App() {
  return (
    <ThemeProvider>
      <ThemedComponent />
    </ThemeProvider>
  )
}

function ThemedComponent() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <div>
      <p>当前主题: {theme}</p>
      <button onClick={toggleTheme}>切换主题</button>
    </div>
  )
}`}
        language="typescript"
        title="Context API 示例"
      />
    </div>
  )
}

// ==================== 4. 复杂状态管理示例 - 购物车 ====================
interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

function ShoppingCartExample() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [items] = useState([
    { id: 1, name: '苹果', price: 5 },
    { id: 2, name: '香蕉', price: 3 },
    { id: 3, name: '橙子', price: 4 },
  ])

  const addToCart = (item: { id: number; name: string; price: number }) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }
      return [...prevCart, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <ShoppingCart className="w-5 h-5 mr-2" />
        4. 复杂状态管理 - 购物车
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">商品列表</h4>
          <div className="space-y-2">
            {items.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200"
              >
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">¥{item.price}</p>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                  加入购物车
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">购物车</h4>
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-8">购物车为空</p>
          ) : (
            <>
              <div className="space-y-2 mb-4">
                {cart.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">¥{item.price} × {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-900">总计:</span>
                  <span className="text-xl font-bold text-blue-600">¥{total.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => setCart([])}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  清空购物车
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <CodeBlock
        code={`function ShoppingCart() {
  const [cart, setCart] = useState<CartItem[]>([])

  // 添加商品到购物车
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        // 如果已存在，增加数量
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }
      // 如果不存在，添加新商品
      return [...prevCart, { ...item, quantity: 1 }]
    })
  }

  // 更新数量
  const updateQuantity = (id, quantity) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    )
  }

  // 计算总价
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div>
      {/* 商品列表和购物车 UI */}
    </div>
  )
}`}
        language="typescript"
        title="复杂状态管理示例"
      />
    </div>
  )
}

// ==================== 5. Redux 示例 ====================
function ReduxCounterExample() {
  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Package className="w-5 h-5 mr-2" />
        5. Redux (Redux Toolkit) - 计数器
      </h3>
      
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => dispatch(decrement())}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          -1
        </button>
        <span className="text-2xl font-bold text-gray-900 min-w-[60px] text-center">
          {count}
        </span>
        <button
          onClick={() => dispatch(increment())}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          +1
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(5))}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          +5
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          重置
        </button>
      </div>

      <CodeBlock
        code={`// 1. 创建 Store (store/reduxStore.ts)
import { configureStore, createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    reset: (state) => { state.value = 0 },
  },
})

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
})

// 2. 在组件中使用
import { useAppDispatch, useAppSelector } from '@/store/reduxStore'
import { increment, decrement } from '@/store/reduxStore'

function Counter() {
  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()

  return (
    <div>
      <p>计数: {count}</p>
      <button onClick={() => dispatch(increment())}>增加</button>
      <button onClick={() => dispatch(decrement())}>减少</button>
    </div>
  )
}

// 3. 在根组件包裹 Provider
import { Provider } from 'react-redux'
import { store } from '@/store/reduxStore'

function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  )
}`}
        language="typescript"
        title="Redux Toolkit 示例"
      />
      
      <div className="mt-4 bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h4 className="font-semibold text-purple-900 mb-2">Redux 特点：</h4>
        <ul className="text-purple-700 text-sm space-y-1">
          <li>• 强大的状态管理，适合大型应用</li>
          <li>• 时间旅行调试（Redux DevTools）</li>
          <li>• 可预测的状态更新（纯函数）</li>
          <li>• 中间件支持（异步操作、日志等）</li>
          <li>• 丰富的生态系统</li>
        </ul>
      </div>
    </div>
  )
}

// ==================== 6. Zustand 示例 ====================
function ZustandCounterExample() {
  const { count, increment, decrement, incrementByAmount, reset } = useCounterStore()

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Package className="w-5 h-5 mr-2" />
        6. Zustand - 计数器
      </h3>
      
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          -1
        </button>
        <span className="text-2xl font-bold text-gray-900 min-w-[60px] text-center">
          {count}
        </span>
        <button
          onClick={increment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          +1
        </button>
        <button
          onClick={() => incrementByAmount(5)}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          +5
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          重置
        </button>
      </div>

      <CodeBlock
        code={`// 1. 创建 Store (store/zustandStore.ts)
import { create } from 'zustand'

interface CounterState {
  count: number
  increment: () => void
  decrement: () => void
  incrementByAmount: (amount: number) => void
  reset: () => void
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  incrementByAmount: (amount) =>
    set((state) => ({ count: state.count + amount })),
  reset: () => set({ count: 0 }),
}))

// 2. 在组件中使用（无需 Provider！）
import { useCounterStore } from '@/store/zustandStore'

function Counter() {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div>
      <p>计数: {count}</p>
      <button onClick={increment}>增加</button>
      <button onClick={decrement}>减少</button>
      <button onClick={reset}>重置</button>
    </div>
  )
}

// 3. 选择性订阅（只订阅需要的部分）
function CounterDisplay() {
  // 只订阅 count，其他状态变化不会导致重新渲染
  const count = useCounterStore((state) => state.count)
  return <p>计数: {count}</p>
}`}
        language="typescript"
        title="Zustand 示例"
      />
      
      <div className="mt-4 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
        <h4 className="font-semibold text-indigo-900 mb-2">Zustand 特点：</h4>
        <ul className="text-indigo-700 text-sm space-y-1">
          <li>• 极简 API，学习曲线低</li>
          <li>• 无需 Provider，使用更简单</li>
          <li>• 自动选择性订阅，性能优化</li>
          <li>• 支持中间件（持久化、日志等）</li>
          <li>• 包体积小（~1KB）</li>
        </ul>
      </div>
    </div>
  )
}

// ==================== 主页面 ====================
export default function StateManagementPage() {
  return (
    <Provider store={store}>
      <ThemeProvider>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">React 状态管理</h1>

          {/* 介绍 */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Database className="w-6 h-6 mr-2" />
              状态管理方式
            </h2>
            <p className="text-gray-600 mb-6">
              React 提供了多种状态管理方式，从简单的组件状态到全局状态管理。
              选择合适的方案取决于你的应用规模和复杂度。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">useState</h3>
                <p className="text-blue-700 text-sm">
                  适用于简单的组件内部状态，如计数器、表单输入等。
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-900 mb-2">useReducer</h3>
                <p className="text-green-700 text-sm">
                  适用于复杂的状态逻辑，多个子值或下一个状态依赖于前一个状态。
                </p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                <h3 className="font-semibold text-purple-900 mb-2">Context API</h3>
                <p className="text-purple-700 text-sm">
                  适用于需要在多个组件间共享的状态，避免 props drilling。
                </p>
              </div>
              <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                <h3 className="font-semibold text-red-900 mb-2">Redux</h3>
                <p className="text-red-700 text-sm">
                  适用于大型应用，需要强大的状态管理和调试工具。
                </p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
                <h3 className="font-semibold text-indigo-900 mb-2">Zustand</h3>
                <p className="text-indigo-700 text-sm">
                  轻量级状态管理，简单易用，适合中小型应用。
                </p>
              </div>
            </div>
          </div>

          {/* 示例 */}
          <div className="space-y-8">
            <CounterExample />
            <TodoListExample />
            <ThemeExample />
            <ShoppingCartExample />
            <ReduxCounterExample />
            <ZustandCounterExample />
          </div>

          {/* 对比总结 */}
          <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Layers className="w-6 h-6 mr-2" />
              何时使用哪种方式？
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">简单状态 → useState</h3>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• 单个值或简单对象</li>
                  <li>• 组件内部使用</li>
                  <li>• 状态更新逻辑简单</li>
                  <li>• 例如：计数器、输入框、开关</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">复杂状态 → useReducer</h3>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• 多个相关状态值</li>
                  <li>• 复杂的状态更新逻辑</li>
                  <li>• 状态更新可预测</li>
                  <li>• 例如：待办事项、表单验证、状态机</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">全局状态 → Context API</h3>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• 多个组件需要共享状态</li>
                  <li>• 避免 props drilling</li>
                  <li>• 不需要频繁更新</li>
                  <li>• 例如：主题、用户信息、语言设置</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">大型应用 → Redux</h3>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• 需要强大的状态管理</li>
                  <li>• 时间旅行调试（Redux DevTools）</li>
                  <li>• 中间件支持（异步、日志）</li>
                  <li>• 例如：大型企业应用、复杂业务逻辑</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">轻量级 → Zustand</h3>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• 简单易用的 API</li>
                  <li>• 无需 Provider，使用方便</li>
                  <li>• 自动选择性订阅</li>
                  <li>• 例如：中小型应用、快速开发</li>
                </ul>
              </div>
            </div>

            {/* Redux vs Zustand 对比 */}
            <div className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Redux vs Zustand 对比</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-3">Redux Toolkit</h4>
                  <ul className="text-gray-700 text-sm space-y-2">
                    <li>✅ 强大的生态系统</li>
                    <li>✅ Redux DevTools 支持</li>
                    <li>✅ 中间件系统完善</li>
                    <li>✅ 适合大型团队协作</li>
                    <li>⚠️ 学习曲线较陡</li>
                    <li>⚠️ 需要更多样板代码</li>
                    <li>⚠️ 包体积较大</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4 border border-indigo-200">
                  <h4 className="font-semibold text-indigo-900 mb-3">Zustand</h4>
                  <ul className="text-gray-700 text-sm space-y-2">
                    <li>✅ 极简 API，易学易用</li>
                    <li>✅ 无需 Provider</li>
                    <li>✅ 自动选择性订阅</li>
                    <li>✅ 包体积小（~1KB）</li>
                    <li>⚠️ 生态系统较小</li>
                    <li>⚠️ 调试工具不如 Redux</li>
                    <li>⚠️ 适合中小型应用</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </ThemeProvider>
    </Provider>
  )
}
