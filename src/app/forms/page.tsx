'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import CodeBlock from '@/components/CodeBlock'
import { FileText, CheckCircle, XCircle, AlertCircle, User, Mail, Phone, MapPin } from 'lucide-react'

// 表单验证模式
const contactSchema = z.object({
  name: z.string().min(2, '姓名至少需要2个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  phone: z.string().regex(/^1[3-9]\d{9}$/, '请输入有效的手机号码'),
  subject: z.string().min(5, '主题至少需要5个字符'),
  message: z.string().min(10, '消息至少需要10个字符'),
  agree: z.boolean().refine(val => val === true, '请同意服务条款')
})

const userSchema = z.object({
  username: z.string().min(3, '用户名至少需要3个字符').max(20, '用户名不能超过20个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  password: z.string().min(8, '密码至少需要8个字符').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, '密码必须包含大小写字母和数字'),
  confirmPassword: z.string(),
  age: z.number().min(18, '年龄必须大于18岁').max(100, '年龄不能超过100岁'),
  country: z.string().min(1, '请选择国家'),
  interests: z.array(z.string()).min(1, '请至少选择一个兴趣'),
  newsletter: z.boolean()
}).refine(data => data.password === data.confirmPassword, {
  message: '密码不匹配',
  path: ['confirmPassword']
})

type ContactFormData = z.infer<typeof contactSchema>
type UserFormData = z.infer<typeof userSchema>

export default function FormsPage() {
  const [activeForm, setActiveForm] = useState<'contact' | 'user'>('contact')
  const [formSubmitted, setFormSubmitted] = useState(false)

  // 联系表单
  const contactForm = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      agree: false
    }
  })

  // 用户注册表单
  const userForm = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      age: 18,
      country: '',
      interests: [],
      newsletter: false
    }
  })

  const onSubmitContact = (data: ContactFormData) => {
    console.log('联系表单数据:', data)
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 3000)
  }

  const onSubmitUser = (data: UserFormData) => {
    console.log('用户表单数据:', data)
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 3000)
  }

  const countries = [
    { value: 'cn', label: '中国' },
    { value: 'us', label: '美国' },
    { value: 'jp', label: '日本' },
    { value: 'kr', label: '韩国' },
    { value: 'uk', label: '英国' }
  ]

  const interests = [
    { value: 'technology', label: '技术' },
    { value: 'design', label: '设计' },
    { value: 'business', label: '商业' },
    { value: 'art', label: '艺术' },
    { value: 'sports', label: '运动' },
    { value: 'music', label: '音乐' }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">表单处理与验证</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <FileText className="w-6 h-6 mr-2" />
            表单处理概述
          </h2>
          <p className="text-gray-600 mb-6">
            现代Web应用中的表单处理涉及数据收集、验证、状态管理和用户体验优化。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">表单验证</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 客户端验证</li>
                <li>• 服务端验证</li>
                <li>• 实时验证</li>
                <li>• 自定义验证规则</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">状态管理</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• 表单状态跟踪</li>
                <li>• 错误状态管理</li>
                <li>• 加载状态</li>
                <li>• 提交状态</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">用户体验</h3>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• 友好的错误提示</li>
                <li>• 自动完成</li>
                <li>• 响应式设计</li>
                <li>• 无障碍访问</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">表单演示</h2>
          
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setActiveForm('contact')}
              className={`px-4 py-2 rounded transition-colors ${
                activeForm === 'contact' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              联系表单
            </button>
            <button
              onClick={() => setActiveForm('user')}
              className={`px-4 py-2 rounded transition-colors ${
                activeForm === 'user' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              用户注册表单
            </button>
          </div>

          {formSubmitted && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              表单提交成功！
            </div>
          )}

          {activeForm === 'contact' ? (
            <form onSubmit={contactForm.handleSubmit(onSubmitContact)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    姓名 *
                  </label>
                  <input
                    {...contactForm.register('name')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入您的姓名"
                  />
                  {contactForm.formState.errors.name && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {contactForm.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-1" />
                    邮箱 *
                  </label>
                  <input
                    {...contactForm.register('email')}
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入您的邮箱"
                  />
                  {contactForm.formState.errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {contactForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  手机号码 *
                </label>
                <input
                  {...contactForm.register('phone')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入您的手机号码"
                />
                {contactForm.formState.errors.phone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <XCircle className="w-4 h-4 mr-1" />
                    {contactForm.formState.errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  主题 *
                </label>
                <input
                  {...contactForm.register('subject')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入主题"
                />
                {contactForm.formState.errors.subject && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <XCircle className="w-4 h-4 mr-1" />
                    {contactForm.formState.errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  消息 *
                </label>
                <textarea
                  {...contactForm.register('message')}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入您的消息"
                />
                {contactForm.formState.errors.message && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <XCircle className="w-4 h-4 mr-1" />
                    {contactForm.formState.errors.message.message}
                  </p>
                )}
              </div>

              <div className="flex items-center">
                <input
                  {...contactForm.register('agree')}
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700">
                  我同意 <a href="#" className="text-blue-600 hover:underline">服务条款</a> 和 <a href="#" className="text-blue-600 hover:underline">隐私政策</a>
                </label>
              </div>
              {contactForm.formState.errors.agree && (
                <p className="text-sm text-red-600 flex items-center">
                  <XCircle className="w-4 h-4 mr-1" />
                  {contactForm.formState.errors.agree.message}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
              >
                提交表单
              </button>
            </form>
          ) : (
            <form onSubmit={userForm.handleSubmit(onSubmitUser)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    用户名 *
                  </label>
                  <input
                    {...userForm.register('username')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入用户名"
                  />
                  {userForm.formState.errors.username && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {userForm.formState.errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱 *
                  </label>
                  <input
                    {...userForm.register('email')}
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入邮箱"
                  />
                  {userForm.formState.errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {userForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    密码 *
                  </label>
                  <input
                    {...userForm.register('password')}
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入密码"
                  />
                  {userForm.formState.errors.password && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {userForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    确认密码 *
                  </label>
                  <input
                    {...userForm.register('confirmPassword')}
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请再次输入密码"
                  />
                  {userForm.formState.errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {userForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    年龄 *
                  </label>
                  <input
                    {...userForm.register('age', { valueAsNumber: true })}
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入年龄"
                  />
                  {userForm.formState.errors.age && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {userForm.formState.errors.age.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    国家 *
                  </label>
                  <select
                    {...userForm.register('country')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">请选择国家</option>
                    {countries.map(country => (
                      <option key={country.value} value={country.value}>
                        {country.label}
                      </option>
                    ))}
                  </select>
                  {userForm.formState.errors.country && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" />
                      {userForm.formState.errors.country.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  兴趣 * (至少选择一个)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {interests.map(interest => (
                    <label key={interest.value} className="flex items-center">
                      <input
                        {...userForm.register('interests')}
                        type="checkbox"
                        value={interest.value}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{interest.label}</span>
                    </label>
                  ))}
                </div>
                {userForm.formState.errors.interests && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <XCircle className="w-4 h-4 mr-1" />
                    {userForm.formState.errors.interests.message}
                  </p>
                )}
              </div>

              <div className="flex items-center">
                <input
                  {...userForm.register('newsletter')}
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700">
                  订阅我们的新闻通讯
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors"
              >
                注册用户
              </button>
            </form>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">技术实现</h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">1. React Hook Form + Zod</h3>
              <CodeBlock
                code={`import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// 定义验证模式
const schema = z.object({
  name: z.string().min(2, '姓名至少需要2个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  age: z.number().min(18, '年龄必须大于18岁')
})

type FormData = z.infer<typeof schema>

export default function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = (data: FormData) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} />
      {errors.name && <span>{errors.name.message}</span>}
      
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
      
      <input {...register('age', { valueAsNumber: true })} />
      {errors.age && <span>{errors.age.message}</span>}
      
      <button type="submit">提交</button>
    </form>
  )
}`}
                language="typescript"
                title="React Hook Form + Zod 示例"
              />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">2. 自定义验证规则</h3>
              <CodeBlock
                code={`// 自定义验证函数
const customValidation = {
  phone: (value: string) => {
    const phoneRegex = /^1[3-9]\d{9}$/
    return phoneRegex.test(value) || '请输入有效的手机号码'
  },
  
  password: (value: string) => {
    const hasUpperCase = /[A-Z]/.test(value)
    const hasLowerCase = /[a-z]/.test(value)
    const hasNumbers = /\d/.test(value)
    const hasMinLength = value.length >= 8
    
    if (!hasMinLength) return '密码至少需要8个字符'
    if (!hasUpperCase) return '密码必须包含大写字母'
    if (!hasLowerCase) return '密码必须包含小写字母'
    if (!hasNumbers) return '密码必须包含数字'
    
    return true
  }
}

// 在Zod中使用
const schema = z.object({
  phone: z.string().refine(customValidation.phone),
  password: z.string().refine(customValidation.password)
})`}
                language="typescript"
                title="自定义验证规则"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">最佳实践</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">表单设计</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 清晰的标签和占位符</li>
                <li>• 合理的字段分组</li>
                <li>• 必填字段明确标识</li>
                <li>• 友好的错误提示</li>
                <li>• 响应式布局</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">性能优化</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• 避免不必要的重新渲染</li>
                <li>• 使用防抖处理输入</li>
                <li>• 异步验证优化</li>
                <li>• 表单状态管理</li>
                <li>• 内存泄漏防护</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




