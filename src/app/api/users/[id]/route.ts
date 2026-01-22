import { NextRequest, NextResponse } from 'next/server'
import { getUserById, updateUser, deleteUser } from '@/lib/users'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: '无效的用户ID' },
        { status: 400 }
      )
    }
    
    const user = getUserById(id)
    
    if (!user) {
      return NextResponse.json(
        { error: '用户未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(user)
  } catch (error) {
    console.error('获取用户失败:', error)
    return NextResponse.json(
      { error: '获取用户失败' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: '无效的用户ID' },
        { status: 400 }
      )
    }
    
    const body = await request.json()
    const { name, email, role } = body
    
    // 验证邮箱格式（如果提供）
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: '邮箱格式不正确' },
          { status: 400 }
        )
      }
    }
    
    const updatedUser = updateUser(id, { name, email, role })
    
    if (!updatedUser) {
      return NextResponse.json(
        { error: '用户未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(updatedUser)
  } catch (error) {
    console.error('更新用户失败:', error)
    
    if (error instanceof Error && error.message === '邮箱已被其他用户使用') {
      return NextResponse.json(
        { error: error.message },
        { status: 409 }
      )
    }
    
    return NextResponse.json(
      { error: '更新用户失败' },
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
        { error: '无效的用户ID' },
        { status: 400 }
      )
    }
    
    const success = deleteUser(id)
    
    if (!success) {
      return NextResponse.json(
        { error: '用户未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { message: '用户删除成功' },
      { status: 200 }
    )
  } catch (error) {
    console.error('删除用户失败:', error)
    return NextResponse.json(
      { error: '删除用户失败' },
      { status: 500 }
    )
  }
}


