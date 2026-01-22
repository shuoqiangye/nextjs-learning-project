import { NextRequest, NextResponse } from 'next/server'
import { resetDatabase } from '@/lib/reset-database'

/**
 * 重置数据库 API
 * 警告：这会删除所有数据并重新初始化！
 * 
 * 使用方法：
 * POST /api/reset
 * 
 * 可选查询参数：
 * - ?confirm=true 确认重置
 */
export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const confirm = searchParams.get('confirm')
    
    if (confirm !== 'true') {
      return NextResponse.json(
        { 
          error: '请确认重置操作',
          message: '添加 ?confirm=true 查询参数来确认重置数据库'
        },
        { status: 400 }
      )
    }
    
    // 执行重置
    resetDatabase()
    
    return NextResponse.json({
      success: true,
      message: '数据库已重置并重新初始化'
    })
  } catch (error) {
    console.error('重置数据库失败:', error)
    return NextResponse.json(
      { 
        error: '重置数据库失败',
        message: error instanceof Error ? error.message : '未知错误'
      },
      { status: 500 }
    )
  }
}
