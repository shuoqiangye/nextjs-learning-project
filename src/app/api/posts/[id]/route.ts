import { NextRequest, NextResponse } from 'next/server'
import { getPostById, updatePost, deletePost } from '@/lib/posts'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: '无效的文章ID' },
        { status: 400 }
      )
    }
    
    const post = getPostById(id)
    
    if (!post) {
      return NextResponse.json(
        { error: '文章未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(post)
  } catch (error) {
    console.error('获取文章失败:', error)
    return NextResponse.json(
      { error: '获取文章失败' },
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
        { error: '无效的文章ID' },
        { status: 400 }
      )
    }
    
    const body = await request.json()
    const { title, content, author_id, author_name, status, tags } = body
    
    const updatedPost = updatePost(id, {
      title,
      content,
      author_id,
      author_name,
      status,
      tags
    })
    
    if (!updatedPost) {
      return NextResponse.json(
        { error: '文章未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(updatedPost)
  } catch (error) {
    console.error('更新文章失败:', error)
    return NextResponse.json(
      { error: '更新文章失败' },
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
        { error: '无效的文章ID' },
        { status: 400 }
      )
    }
    
    const success = deletePost(id)
    
    if (!success) {
      return NextResponse.json(
        { error: '文章未找到' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { message: '文章删除成功' },
      { status: 200 }
    )
  } catch (error) {
    console.error('删除文章失败:', error)
    return NextResponse.json(
      { error: '删除文章失败' },
      { status: 500 }
    )
  }
}
