import { NextRequest, NextResponse } from 'next/server'
import { getAllUsers, createUser, getUserByEmail } from '@/lib/users'

export async function GET() {
  try {
    const users = getAllUsers()
    return NextResponse.json(users)
  } catch (error) {
    console.error('获取用户失败:', error)
    return NextResponse.json(
      { error: '获取用户失败' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, role = 'user' } = body
    
    // 验证必填字段
    if (!name || !email) {
      return NextResponse.json(
        { error: '姓名和邮箱是必填字段' },
        { status: 400 }
      )
    }
    
    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: '邮箱格式不正确' },
        { status: 400 }
      )
    }
    
    // 检查邮箱是否已存在
    const existingUser = getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: '邮箱已存在' },
        { status: 409 }
      )
    }
    
    // 创建新用户
    const newUser = createUser({ name, email, role })
    
    return NextResponse.json(newUser, { status: 201 })
  } catch (error) {
    console.error('创建用户失败:', error)
    return NextResponse.json(
      { error: '创建用户失败' },
      { status: 500 }
    )
  }
}




