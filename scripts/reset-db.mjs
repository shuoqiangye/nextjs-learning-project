#!/usr/bin/env node

/**
 * 重置数据库脚本
 * 
 * 使用方法：
 * node scripts/reset-db.mjs
 * 
 * 或者：
 * npm run reset-db
 */

import { resetDatabase } from '../src/lib/reset-database.js'

console.log('🔄 开始重置数据库...')

try {
  resetDatabase()
  console.log('✅ 数据库重置完成！')
  process.exit(0)
} catch (error) {
  console.error('❌ 数据库重置失败:', error)
  process.exit(1)
}
