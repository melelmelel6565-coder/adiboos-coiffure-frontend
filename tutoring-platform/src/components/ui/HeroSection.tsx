'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'

export default function HeroSection() {
  const { user, profile } = useAuth()

  return (
    <section className="section-padding bg-gradient-to-br from-neutral-50 via-primary-50 to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 overflow-hidden relative">
      {/* خلفية متحركة */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary-300 dark:bg-primary-700 rounded-full opacity-30 animate-ping"></div>
        <div className="absolute bottom-40 right-1/3 w-8 h-8 bg-secondary-300 dark:bg-secondary-700 rounded-full opacity-25 animate-bounce" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="page-container relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* العنوان الرئيسي */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
            منصة 
            <span className="text-gradient">الدروس الخصوصية</span>
            <br />
            الأولى في تونس
          </h1>
          
          {/* الوصف */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed animate-slide-up">
            اربط مع أفضل المعلمين واحصل على دروس خصوصية متطورة
            <br />
            مع فصول افتراضية مباشرة ونظام حجز سهل وآمن
          </p>
          
          {/* إحصائيات سريعة */}
          <div className="flex flex-wrap justify-center gap-8 mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">500+</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">معلم متخصص</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400">10k+</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">طالب راض</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">98%</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">معدل رضا</div>
            </div>
          </div>
          
          {/* أزرار العمل */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
            {user ? (
              <>
                <Link 
                  href={profile?.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student'}
                  className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  اذهب إلى لوحة التحكم
                  <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Link>
                <Link 
                  href="/services"
                  className="btn-outline inline-flex items-center justify-center px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  استعرض الخدمات
                  <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </Link>
              </>
            ) : (
              <>
                <Link 
                  href="/auth/signup"
                  className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  ابدأ الآن مجاناً
                  <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </Link>
                <Link 
                  href="/services"
                  className="btn-outline inline-flex items-center justify-center px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  استعرض الخدمات
                  <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </Link>
              </>
            )}
          </div>
          
          {/* رسالة الثقة */}
          <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 animate-fade-in" style={{ animationDelay: '0.9s' }}>
            منصة معتمدة من آلاف المعلمين والطلاب في تونس • بيانات آمنة 100%
          </p>
        </div>
      </div>
    </section>
  )
}