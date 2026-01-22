import { NextRequest, NextResponse } from 'next/server'
import { getTodoById, updateTodo, deleteTodo } from '@/lib/todos'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: '无效的待办事项ID' },
        { status: 400 }
      )
    }
    
    const todo = getTodoById(id)
    
    if (!todo) {
      return NextResponse.json(
        { error: '待办事项未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(todo)
  } catch (error) {
    console.error('获取待办事项失败:', error)
    return NextResponse.json(
      { error: '获取待办事项失败' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: '无效的待办事项ID' },
        { status: 400 }
      )
    }
    
    const body = await request.json()
    const { text, completed } = body
    
    const updateData: { text?: string; completed?: boolean } = {}
    
    if (text !== undefined) {
      if (typeof text !== 'string' || text.trim().length === 0) {
        return NextResponse.json(
          { error: '待办事项文本不能为空' },
          { status: 400 }
        )
      }
      updateData.text = text.trim()
    }
    
    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return NextResponse.json(
          { error: 'completed 必须是布尔值' },
          { status: 400 }
        )
      }
      updateData.completed = completed
    }
    
    const updatedTodo = updateTodo(id, updateData)
    
    if (!updatedTodo) {
      return NextResponse.json(
        { error: '待办事项未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(updatedTodo)
  } catch (error) {
    console.error('更新待办事项失败:', error)
    return NextResponse.json(
      { error: '更新待办事项失败' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: '无效的待办事项ID' },
        { status: 400 }
      )
    }
    
    const deleted = deleteTodo(id)
    
    if (!deleted) {
      return NextResponse.json(
        { error: '待办事项未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('删除待办事项失败:', error)
    return NextResponse.json(
      { error: '删除待办事项失败' },
      { status: 500 }
    )
  }
}
