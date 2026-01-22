#!/bin/bash

# 重置数据库脚本
# 删除数据库文件，下次启动时会自动重新初始化

echo "🔄 正在重置数据库..."

# 删除数据库文件
if [ -f "database.sqlite" ]; then
  rm database.sqlite
  echo "✅ 数据库文件已删除"
else
  echo "ℹ️ 数据库文件不存在"
fi

echo "✅ 重置完成！重启服务器后会自动重新初始化数据库。"
