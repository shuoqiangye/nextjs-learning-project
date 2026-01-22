// CDN性能测试脚本
const https = require('https')
const http = require('http')
const { performance } = require('perf_hooks')

// 模拟不同地区的用户请求
const locations = [
  { name: '北京', latency: 10, cdnHit: true },
  { name: '上海', latency: 15, cdnHit: true },
  { name: '广州', latency: 20, cdnHit: true },
  { name: '深圳', latency: 25, cdnHit: true },
  { name: '成都', latency: 30, cdnHit: false }, // 模拟CDN未命中
  { name: '西安', latency: 35, cdnHit: false },
  { name: '美国', latency: 200, cdnHit: true },
  { name: '欧洲', latency: 180, cdnHit: true }
]

// 模拟不同类型的请求
const requestTypes = [
  { type: '静态资源', size: '100KB', cacheTime: 86400 },
  { type: 'API响应', size: '5KB', cacheTime: 3600 },
  { type: '图片', size: '500KB', cacheTime: 2592000 },
  { type: '视频', size: '10MB', cacheTime: 2592000 }
]

// 模拟网络请求延迟
function simulateRequest(latency, size, cdnHit) {
  return new Promise((resolve) => {
    const baseLatency = cdnHit ? latency : latency + 150 // CDN未命中时增加回源延迟
    const sizeDelay = Math.floor(parseInt(size) / 1000) // 根据文件大小增加延迟
    const totalDelay = baseLatency + sizeDelay
    
    setTimeout(() => {
      resolve({
        latency: totalDelay,
        cdnHit,
        size,
        cacheStatus: cdnHit ? 'HIT' : 'MISS'
      })
    }, totalDelay)
  })
}

// 测试CDN性能
async function testCDNPerformance() {
  console.log('🌐 CDN性能测试开始...\n')
  
  const results = []
  
  for (const location of locations) {
    console.log(`📍 测试地区: ${location.name}`)
    
    for (const requestType of requestTypes) {
      const startTime = performance.now()
      
      const result = await simulateRequest(
        location.latency,
        requestType.size,
        location.cdnHit
      )
      
      const endTime = performance.now()
      const actualTime = endTime - startTime
      
      results.push({
        location: location.name,
        type: requestType.type,
        size: requestType.size,
        cacheTime: requestType.cacheTime,
        latency: result.latency,
        cdnHit: result.cdnHit,
        cacheStatus: result.cacheStatus,
        actualTime: Math.round(actualTime)
      })
      
      console.log(`  ${requestType.type}: ${result.latency}ms (${result.cacheStatus})`)
    }
    console.log('')
  }
  
  return results
}

// 分析结果
function analyzeResults(results) {
  console.log('📊 性能分析结果:\n')
  
  // 按地区统计
  const locationStats = {}
  results.forEach(result => {
    if (!locationStats[result.location]) {
      locationStats[result.location] = {
        totalRequests: 0,
        totalLatency: 0,
        cdnHits: 0,
        cdnMisses: 0
      }
    }
    
    locationStats[result.location].totalRequests++
    locationStats[result.location].totalLatency += result.latency
    if (result.cdnHit) {
      locationStats[result.location].cdnHits++
    } else {
      locationStats[result.location].cdnMisses++
    }
  })
  
  console.log('🌍 各地区性能统计:')
  console.log('地区\t\t平均延迟\tCDN命中率\t总请求数')
  console.log('─'.repeat(60))
  
  Object.entries(locationStats).forEach(([location, stats]) => {
    const avgLatency = Math.round(stats.totalLatency / stats.totalRequests)
    const hitRate = Math.round((stats.cdnHits / stats.totalRequests) * 100)
    console.log(`${location.padEnd(8)}\t${avgLatency}ms\t\t${hitRate}%\t\t${stats.totalRequests}`)
  })
  
  console.log('\n📈 按请求类型统计:')
  const typeStats = {}
  results.forEach(result => {
    if (!typeStats[result.type]) {
      typeStats[result.type] = {
        totalRequests: 0,
        totalLatency: 0,
        cdnHits: 0,
        sizes: []
      }
    }
    
    typeStats[result.type].totalRequests++
    typeStats[result.type].totalLatency += result.latency
    typeStats[result.type].sizes.push(result.size)
    if (result.cdnHit) {
      typeStats[result.type].cdnHits++
    }
  })
  
  console.log('类型\t\t平均延迟\tCDN命中率\t文件大小')
  console.log('─'.repeat(60))
  
  Object.entries(typeStats).forEach(([type, stats]) => {
    const avgLatency = Math.round(stats.totalLatency / stats.totalRequests)
    const hitRate = Math.round((stats.cdnHits / stats.totalRequests) * 100)
    const avgSize = stats.sizes[0] // 假设同类型文件大小相同
    console.log(`${type.padEnd(8)}\t${avgLatency}ms\t\t${hitRate}%\t\t${avgSize}`)
  })
  
  // CDN效果分析
  console.log('\n🎯 CDN效果分析:')
  const cdnHitResults = results.filter(r => r.cdnHit)
  const cdnMissResults = results.filter(r => !r.cdnHit)
  
  if (cdnHitResults.length > 0 && cdnMissResults.length > 0) {
    const avgCdnHitLatency = Math.round(
      cdnHitResults.reduce((sum, r) => sum + r.latency, 0) / cdnHitResults.length
    )
    const avgCdnMissLatency = Math.round(
      cdnMissResults.reduce((sum, r) => sum + r.latency, 0) / cdnMissResults.length
    )
    
    const improvement = Math.round(((avgCdnMissLatency - avgCdnHitLatency) / avgCdnMissLatency) * 100)
    
    console.log(`CDN命中平均延迟: ${avgCdnHitLatency}ms`)
    console.log(`CDN未命中平均延迟: ${avgCdnMissLatency}ms`)
    console.log(`性能提升: ${improvement}%`)
  }
  
  // 缓存策略建议
  console.log('\n💡 缓存策略建议:')
  console.log('静态资源 (图片、CSS、JS): 建议缓存30天')
  console.log('API响应: 建议缓存1小时')
  console.log('视频内容: 建议缓存30天')
  console.log('用户个性化内容: 不建议缓存')
  
  // 成本分析
  console.log('\n💰 成本分析:')
  const totalRequests = results.length
  const cdnHits = results.filter(r => r.cdnHit).length
  const cdnMisses = totalRequests - cdnHits
  
  console.log(`总请求数: ${totalRequests}`)
  console.log(`CDN命中: ${cdnHits} (${Math.round((cdnHits/totalRequests)*100)}%)`)
  console.log(`回源请求: ${cdnMisses} (${Math.round((cdnMisses/totalRequests)*100)}%)`)
  console.log(`带宽节省: ${Math.round((cdnHits/totalRequests)*100)}%`)
}

// 模拟CDN配置测试
function testCDNConfiguration() {
  console.log('\n⚙️ CDN配置测试:\n')
  
  const configurations = [
    {
      name: '基础CDN配置',
      cacheTime: 3600,
      compression: false,
      edgeLocations: 10
    },
    {
      name: '优化CDN配置',
      cacheTime: 86400,
      compression: true,
      edgeLocations: 50
    },
    {
      name: '企业级CDN配置',
      cacheTime: 2592000,
      compression: true,
      edgeLocations: 200,
      edgeComputing: true
    }
  ]
  
  configurations.forEach(config => {
    console.log(`📋 ${config.name}:`)
    console.log(`  缓存时间: ${config.cacheTime}秒 (${Math.round(config.cacheTime/3600)}小时)`)
    console.log(`  压缩: ${config.compression ? '启用' : '禁用'}`)
    console.log(`  边缘节点: ${config.edgeLocations}个`)
    if (config.edgeComputing) {
      console.log(`  边缘计算: 启用`)
    }
    console.log('')
  })
}

// 主函数
async function main() {
  try {
    const results = await testCDNPerformance()
    analyzeResults(results)
    testCDNConfiguration()
    
    console.log('\n🎉 CDN性能测试完成！')
    console.log('\n📚 总结:')
    console.log('1. CDN能显著降低全球用户的访问延迟')
    console.log('2. 静态资源适合长期缓存，动态内容适合短期缓存')
    console.log('3. 边缘节点数量越多，覆盖范围越广')
    console.log('4. 压缩和边缘计算能进一步提升性能')
    console.log('5. 合理的缓存策略能大幅节省带宽成本')
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message)
  }
}

// 运行测试
if (require.main === module) {
  main()
}

module.exports = { testCDNPerformance, analyzeResults }


