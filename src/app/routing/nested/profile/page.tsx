import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">个人资料</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 个人信息卡片 */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <div className="w-24 h-24 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">张三</h3>
            <p className="text-gray-600 mb-4">前端开发工程师</p>
            
            <div className="space-y-3 text-left">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 mr-3" />
                <span>zhangsan@example.com</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 mr-3" />
                <span>+86 138 0013 8000</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-3" />
                <span>北京市朝阳区</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-3" />
                <span>2020年3月加入</span>
              </div>
            </div>
          </div>
        </div>

        {/* 详细信息 */}
        <div className="lg:col-span-2">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">关于我</h3>
              <p className="text-gray-600 leading-relaxed">
                我是一名经验丰富的前端开发工程师，专注于React和Next.js技术栈。
                在过去5年中，我参与开发了多个大型Web应用项目，对现代前端开发有深入的理解。
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">技能专长</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">前端技术</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>React</span>
                      <span className="text-gray-500">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Next.js</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Next.js</span>
                      <span className="text-gray-500">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">TypeScript</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>TypeScript</span>
                      <span className="text-gray-500">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">CSS/UI</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Tailwind CSS</span>
                      <span className="text-gray-500">88%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




