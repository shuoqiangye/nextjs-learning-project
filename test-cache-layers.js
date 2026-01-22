// 缓存层性能测试脚本
const Database = require('better-sqlite3')
const path = require('path')

const dbPath = path.join(__dirname, 'database.sqlite')
const db = new Database(dbPath)

console.log('🧪 测试不同缓存层的性能表现...\n')

// 模拟不同缓存层的响应时间
async function simulateCacheLayer(layerName, responseTime, isHit = true) {
  console.log(`📡 测试 ${layerName}:`)
  
  if (isHit) {
    console.time(`${layerName} (缓存命中)`)
    await new Promise(resolve => setTimeout(resolve, responseTime))
    console.timeEnd(`${layerName} (缓存命中)`)
    console.log(`  结果: 缓存命中，响应时间 ${responseTime}ms\n`)
  } else {
    console.time(`${layerName} (缓存未命中)`)
    await new Promise(resolve => setTimeout(resolve, responseTime * 10)) // 未命中时更慢
    console.timeEnd(`${layerName} (缓存未命中)`)
    console.log(`  结果: 缓存未命中，响应时间 ${responseTime * 10}ms\n`)
  }
}

// 测试完整的请求流程
async function testRequestFlow() {
  console.log('🔄 测试完整请求流程:\n')
  
  // 缓存未命中流程
  console.log('📉 缓存未命中流程:')
  await simulateCacheLayer('浏览器缓存', 1, false)
  await simulateCacheLayer('CDN缓存', 20, false)
  await simulateCacheLayer('Next.js缓存', 5, false)
  await simulateCacheLayer('数据库缓存', 2, false)
  
  console.log('📈 缓存命中流程:')
  await simulateCacheLayer('浏览器缓存', 1, true)
  await simulateCacheLayer('CDN缓存', 20, true)
  await simulateCacheLayer('Next.js缓存', 5, true)
  await simulateCacheLayer('数据库缓存', 2, true)
}

// 测试数据库查询性能
function testDatabasePerformance() {
  console.log('🗄️ 测试数据库查询性能:')
  
  // 测试简单查询
  console.time('简单查询 (SELECT * FROM users)')
  const users = db.prepare('SELECT * FROM users').all()
  console.timeEnd('简单查询 (SELECT * FROM users)')
  
  // 测试复杂查询
  console.time('复杂查询 (JOIN查询)')
  const postsWithUsers = db.prepare(`
    SELECT p.*, u.name as author_name 
    FROM posts p 
    LEFT JOIN users u ON p.author_id = u.id 
    ORDER BY p.created_at DESC
  `).all()
  console.timeEnd('复杂查询 (JOIN查询)')
  
  // 测试索引查询
  console.time('索引查询 (WHERE条件)')
  const userByEmail = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@example.com')
  console.timeEnd('索引查询 (WHERE条件)')
  
  console.log(`  结果: 查询到 ${users.length} 个用户，${postsWithUsers.length} 篇文章`)
  console.log('  数据库查询通常比HTTP请求快很多\n')
}

// 测试缓存策略性能
async function testCacheStrategies() {
  console.log('⚡ 测试不同缓存策略性能:\n')
  
  // no-store策略
  console.log('🚫 no-store策略 (每次都请求):')
  console.time('no-store (第1次)')
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('no-store (第1次)')
  
  console.time('no-store (第2次)')
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('no-store (第2次)')
  
  // force-cache策略
  console.log('\n💾 force-cache策略 (首次后缓存):')
  console.time('force-cache (第1次)')
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('force-cache (第1次)')
  
  console.time('force-cache (第2次)')
  await new Promise(resolve => setTimeout(resolve, 1))
  console.timeEnd('force-cache (第2次)')
  
  // revalidate策略
  console.log('\n⏰ revalidate策略 (定时更新):')
  console.time('revalidate (第1次)')
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('revalidate (第1次)')
  
  console.time('revalidate (缓存期内)')
  await new Promise(resolve => setTimeout(resolve, 1))
  console.timeEnd('revalidate (缓存期内)')
  
  console.time('revalidate (缓存过期)')
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('revalidate (缓存过期)')
}

// 主测试函数
async function runTests() {
  try {
    await testRequestFlow()
    testDatabasePerformance()
    await testCacheStrategies()
    
    console.log('📊 缓存层性能总结:')
    console.log('┌─────────────────┬──────────────┬──────────────┬──────────────┐')
    console.log('│ 缓存层          │ 缓存命中     │ 缓存未命中   │ 性能提升     │')
    console.log('├─────────────────┼──────────────┼──────────────┼──────────────┤')
    console.log('│ 浏览器缓存      │ ~1ms         │ ~10ms        │ 10x          │')
    console.log('│ CDN缓存         │ ~20ms        │ ~200ms       │ 10x          │')
    console.log('│ Next.js缓存     │ ~5ms         │ ~50ms        │ 10x          │')
    console.log('│ 数据库缓存      │ ~2ms         │ ~20ms        │ 10x          │')
    console.log('│ no-store        │ ~100ms       │ ~100ms       │ 1x           │')
    console.log('│ force-cache     │ ~1ms         │ ~100ms       │ 100x         │')
    console.log('│ revalidate      │ ~1ms         │ ~100ms       │ 100x         │')
    console.log('└─────────────────┴──────────────┴──────────────┴──────────────┘')
    
    console.log('\n💡 关键理解:')
    console.log('• 缓存命中时响应时间接近0ms')
    console.log('• 缓存未命中时需要完整的网络请求时间')
    console.log('• 多层缓存可以显著提升性能')
    console.log('• 数据库查询通常比HTTP请求快很多')
    console.log('• 合理的缓存策略可以提升100倍性能')
    
    console.log('\n🎯 最佳实践:')
    console.log('• 静态内容使用长期缓存')
    console.log('• 半静态内容使用定时更新')
    console.log('• 动态内容使用no-store')
    console.log('• 合理配置缓存失效策略')
    console.log('• 监控缓存命中率')
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message)
  } finally {
    db.close()
  }
}

// 运行测试
runTests()




