import { NextRequest, NextResponse } from 'next/server'
import { getPosts, createPost } from '@/lib/posts'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const tag = searchParams.get('tag')
    const author = searchParams.get('author')
    const status = searchParams.get('status')

    const filters = {
      page,
      limit,
      ...(tag && { tag }),
      ...(author && { author }),
      ...(status && { status })
    }

    const result = getPosts(filters)
    return NextResponse.json(result)
  } catch (error) {
    console.error('获取文章失败:', error)
    return NextResponse.json(
      { error: '获取文章失败' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, author_id, author_name, status = 'published', tags = [] } = body
    
    // 验证必填字段
    if (!title || !content || !author_name) {
      return NextResponse.json(
        { error: '标题、内容和作者是必填字段' },
        { status: 400 }
      )
    }
    
    // 创建新文章
    const newPost = createPost({
      title,
      content,
      author_id,
      author_name,
      status,
      tags
    })
    
    return NextResponse.json(newPost, { status: 201 })
  } catch (error) {
    console.error('创建文章失败:', error)
    return NextResponse.json(
      { error: '创建文章失败' },
      { status: 500 }
    )
  }
}
