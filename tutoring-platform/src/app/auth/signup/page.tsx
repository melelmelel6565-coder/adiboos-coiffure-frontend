'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import type { UserRole } from '@/types/database'
import toast from 'react-hot-toast'

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as UserRole
  })
  const [loading, setLoading] = useState(false)
  
  const { signUp } = useAuth()
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    // التحقق من البيانات
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('يرجى ملء جميع الحقول')
      return
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('كلمتا المرور غير متطابقتان')
      return
    }
    
    if (formData.password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل')
      return
    }
    
    try {
      setLoading(true)
      await signUp(formData.email, formData.password, {
        name: formData.name,
        role: formData.role
      })
      
      // التوجيه بعد التسجيل الناجح
      router.push('/auth/signin')
    } catch (error: any) {
      console.error('خطأ في إنشاء الحساب:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* الرأس */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            إنشاء حساب جديد
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            انضم إلى منصتنا التعليمية وابدأ رحلتك في التعلم
          </p>
        </div>

        {/* نموذج إنشاء الحساب */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="card animate-slide-up">
            <div className="space-y-6">
              {/* نوع الحساب */}
              <div>
                <label htmlFor="role" className="form-label">
                  نوع الحساب
                </label>
                <select
                  id="role"
                  name="role"
                  className="form-input"
                  value={formData.role}
                  onChange={handleInputChange}
                  disabled={loading}
                >
                  <option value="student">طالب - أريد حجز دروس</option>
                  <option value="teacher">معلم - أريد تقديم دروس</option>
                </select>
              </div>
              
              {/* الاسم الكامل */}
              <div>
                <label htmlFor="name" className="form-label">
                  الاسم الكامل
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="form-input"
                  placeholder="الاسم الأول والأخير"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>
              
              {/* البريد الإلكتروني */}
              <div>
                <label htmlFor="email" className="form-label">
                  البريد الإلكتروني
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="form-input"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>
              
              {/* كلمة المرور */}
              <div>
                <label htmlFor="password" className="form-label">
                  كلمة المرور
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="form-input"
                  placeholder="على الأقل 6 أحرف"
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>
              
              {/* تأكيد كلمة المرور */}
              <div>
                <label htmlFor="confirmPassword" className="form-label">
                  تأكيد كلمة المرور
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="form-input"
                  placeholder="أعد إدخال كلمة المرور"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>
            </div>
            
            {/* زر إنشاء الحساب */}
            <div className="mt-6">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" color="white" />
                    <span className="mr-2">جارٍ إنشاء الحساب...</span>
                  </>
                ) : (
                  'إنشاء الحساب'
                )}
              </button>
            </div>
          </div>
        </form>
        
        {/* رابط تسجيل الدخول */}
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-300">
            لديك حساب بالفعل؟{' '}
            <Link 
              href="/auth/signin" 
              className="text-primary-600 hover:text-primary-500 font-semibold transition-colors"
            >
              تسجيل الدخول
            </Link>
          </p>
        </div>
        
        {/* رابط العودة إلى الرئيسية */}
        <div className="text-center">
          <Link 
            href="/" 
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors inline-flex items-center"
          >
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </div>
  )
}