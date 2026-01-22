import { BarChart3, Users, DollarSign, TrendingUp } from 'lucide-react'

export default function NestedDashboardPage() {
  const stats = [
    {
      title: '总用户数',
      value: '12,345',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: '总收入',
      value: '$45,678',
      change: '+8%',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: '转化率',
      value: '3.2%',
      change: '+2.1%',
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      title: '活跃用户',
      value: '8,901',
      change: '+15%',
      icon: BarChart3,
      color: 'bg-orange-500'
    }
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">仪表板概览</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm font-medium text-green-600">{stat.change}</span>
              <span className="text-sm text-gray-500 ml-1">vs 上月</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">最近活动</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">新用户注册</p>
                <p className="text-xs text-gray-500">2分钟前</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">订单完成</p>
                <p className="text-xs text-gray-500">5分钟前</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">系统更新</p>
                <p className="text-xs text-gray-500">10分钟前</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">布局说明</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <p>这个页面展示了嵌套路由的布局结构：</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>左侧导航栏由 layout.tsx 提供</li>
              <li>主内容区域由 page.tsx 提供</li>
              <li>导航在不同页面间保持状态</li>
              <li>布局在子路由间共享</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}




