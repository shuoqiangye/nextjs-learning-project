// 缓存性能测试脚本
const Database = require('better-sqlite3')
const path = require('path')

const dbPath = path.join(__dirname, 'database.sqlite')
const db = new Database(dbPath)

console.log('🧪 测试不同缓存策略的HTTP请求行为...\n')

// 模拟不同的缓存策略
async function testNoStore() {
  console.log('📡 测试 no-store 策略:')
  console.time('no-store (首次)')
  // 模拟HTTP请求延迟
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('no-store (首次)')
  
  console.time('no-store (第二次)')
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('no-store (第二次)')
  
  console.log('  结果: 每次都发起HTTP请求，有网络延迟\n')
}

async function testForceCache() {
  console.log('💾 测试 force-cache 策略:')
  console.time('force-cache (首次)')
  // 模拟HTTP请求延迟
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('force-cache (首次)')
  
  console.time('force-cache (第二次)')
  // 模拟从缓存返回（几乎无延迟）
  await new Promise(resolve => setTimeout(resolve, 1))
  console.timeEnd('force-cache (第二次)')
  
  console.log('  结果: 首次HTTP请求，后续从缓存返回\n')
}

async function testRevalidate() {
  console.log('⏰ 测试 revalidate 策略 (60秒):')
  console.time('revalidate (首次)')
  // 模拟HTTP请求延迟
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('revalidate (首次)')
  
  console.time('revalidate (缓存期内)')
  // 模拟从缓存返回
  await new Promise(resolve => setTimeout(resolve, 1))
  console.timeEnd('revalidate (缓存期内)')
  
  console.time('revalidate (缓存过期)')
  // 模拟重新请求
  await new Promise(resolve => setTimeout(resolve, 100))
  console.timeEnd('revalidate (缓存过期)')
  
  console.log('  结果: 首次HTTP请求，缓存期内从缓存返回，过期后重新请求\n')
}

// 测试数据库查询性能
function testDatabasePerformance() {
  console.log('🗄️ 测试数据库查询性能:')
  
  console.time('数据库查询 (首次)')
  const users = db.prepare('SELECT * FROM users').all()
  console.timeEnd('数据库查询 (首次)')
  
  console.time('数据库查询 (第二次)')
  const users2 = db.prepare('SELECT * FROM users').all()
  console.timeEnd('数据库查询 (第二次)')
  
  console.log(`  结果: 查询到 ${users.length} 个用户`)
  console.log('  数据库查询通常比HTTP请求快很多\n')
}

// 主测试函数
async function runTests() {
  try {
    await testNoStore()
    await testForceCache()
    await testRevalidate()
    testDatabasePerformance()
    
    console.log('📊 性能对比总结:')
    console.log('┌─────────────────┬──────────────┬──────────────┐')
    console.log('│ 缓存策略        │ 首次请求     │ 后续请求     │')
    console.log('├─────────────────┼──────────────┼──────────────┤')
    console.log('│ no-store        │ ~100ms       │ ~100ms       │')
    console.log('│ force-cache     │ ~100ms       │ ~1ms         │')
    console.log('│ revalidate      │ ~100ms       │ ~1ms (缓存)  │')
    console.log('│ 数据库查询      │ ~1ms         │ ~1ms         │')
    console.log('└─────────────────┴──────────────┴──────────────┘')
    
    console.log('\n💡 关键理解:')
    console.log('• no-store: 每次都发起HTTP请求，有网络延迟')
    console.log('• force-cache: 首次请求后，后续从缓存返回')
    console.log('• revalidate: 智能缓存，定时重新请求')
    console.log('• 缓存命中时响应时间接近0ms')
    console.log('• 网络延迟通常是性能瓶颈')
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message)
  } finally {
    db.close()
  }
}

// 运行测试
runTests()




