import { NextRequest, NextResponse } from 'next/server'
import { getAllUsers } from '@/lib/users'
import { getPosts } from '@/lib/posts'

// 模拟不同缓存策略的API端点
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const strategy = searchParams.get('strategy')
  
  try {
    let data: any = {}
    let delay = 0
    
    switch (strategy) {
      case 'no-store':
        // 无缓存：每次都获取最新数据
        delay = 1000 // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, delay))
        data = {
          strategy: 'no-store',
          data: '实时数据',
          timestamp: new Date().toISOString(),
          description: '每次请求都获取最新数据',
          users: await getAllUsers(),
          posts: (await getPosts({ limit: 3 })).posts
        }
        break
        
      case 'force-cache':
        // 强制缓存：静态数据
        delay = 500
        await new Promise(resolve => setTimeout(resolve, delay))
        data = {
          strategy: 'force-cache',
          data: '静态数据',
          timestamp: new Date().toISOString(),
          description: '缓存数据直到手动清除',
          users: await getAllUsers(),
          posts: (await getPosts({ limit: 3 })).posts
        }
        break
        
      case 'revalidate':
        // 重新验证：半静态数据
        delay = 800
        await new Promise(resolve => setTimeout(resolve, delay))
        data = {
          strategy: 'revalidate',
          data: '半静态数据',
          timestamp: new Date().toISOString(),
          description: '每60秒重新验证一次',
          users: await getAllUsers(),
          posts: (await getPosts({ limit: 3 })).posts
        }
        break
        
      default:
        return NextResponse.json(
          { error: 'Invalid strategy' },
          { status: 400 }
        )
    }
    
    // 根据策略设置不同的缓存头
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }
    
    switch (strategy) {
      case 'no-store':
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate'
        break
      case 'force-cache':
        headers['Cache-Control'] = 'public, max-age=31536000, immutable'
        break
      case 'revalidate':
        headers['Cache-Control'] = 'public, max-age=60, s-maxage=60'
        break
    }
    
    return NextResponse.json(data, { headers })
    
  } catch (error) {
    console.error('Cache demo API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
