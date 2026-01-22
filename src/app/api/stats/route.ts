import { NextResponse } from 'next/server'
import { getUserStats } from '@/lib/users'
import { getPostStats } from '@/lib/posts'

export async function GET() {
  try {
    const userStats = getUserStats()
    const postStats = getPostStats()
    
    return NextResponse.json({
      users: userStats,
      posts: postStats,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('获取统计信息失败:', error)
    return NextResponse.json(
      { error: '获取统计信息失败' },
      { status: 500 }
    )
  }
}




