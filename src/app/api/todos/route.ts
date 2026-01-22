import { NextRequest, NextResponse } from 'next/server'
import { getAllTodos, createTodo } from '@/lib/todos'

export async function GET() {
  try {
    const todos = getAllTodos()
    return NextResponse.json(todos)
  } catch (error) {
    console.error('获取待办事项失败:', error)
    return NextResponse.json(
      { error: '获取待办事项失败' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, completed = false } = body
    
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { error: '待办事项文本不能为空' },
        { status: 400 }
      )
    }
    
    const newTodo = createTodo({ text: text.trim(), completed })
    return NextResponse.json(newTodo, { status: 201 })
  } catch (error) {
    console.error('创建待办事项失败:', error)
    return NextResponse.json(
      { error: '创建待办事项失败' },
      { status: 500 }
    )
  }
}
