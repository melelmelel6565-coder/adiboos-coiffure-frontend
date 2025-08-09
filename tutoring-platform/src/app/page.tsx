'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import type { Service } from '@/types/database'

// مكونات الواجهة
import HeroSection from '@/components/ui/HeroSection'
import ServicesGrid from '@/components/ui/ServicesGrid'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function HomePage() {
  const { user, profile } = useAuth()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadServices()
  }, [])

  async function loadServices() {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(6) // أظهر أحدث 6 خدمات فقط

      if (error) throw error
      setServices(data || [])
    } catch (error) {
      console.error('خطأ في تحميل الخدمات:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      {/* قسم البطل الرئيسي */}
      <HeroSection />
      
      {/* قسم الخدمات المميزة */}
      <section className="section-padding">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              الخدمات المتاحة
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              اكتشف مجموعة متنوعة من الدروس الخصوصية المتاحة مع أفضل المعلمين
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : (
            <>
              <ServicesGrid services={services} />
              
              {/* رابط لعرض جميع الخدمات */}
              <div className="text-center mt-12">
                <Link 
                  href="/services"
                  className="btn-primary inline-flex items-center px-8 py-3 text-lg"
                >
                  عرض جميع الخدمات
                  <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
      
      {/* قسم المميزات */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="page-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              لماذا تختار منصتنا؟
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              نوفر لك تجربة تعليمية متكاملة ومتطورة
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-hover text-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                فصول افتراضية متقدمة
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                تقنية Jitsi Meet المتطورة للتفاعل المباشر مع المعلم والطلاب الآخرين
              </p>
            </div>
            
            <div className="card-hover text-center">
              <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                أسعار مناسبة
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                أسعار تنافسية مع نظام دفع مرن وآمن عبر رفع الإيصالات
              </p>
            </div>
            
            <div className="card-hover text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                معلمون مؤهلون
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                معلمون متخصصون وذوو خبرة في مختلف المواد الدراسية
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* قسم دعوة للعمل */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="page-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ابدأ رحلتك التعليمية اليوم
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف الطلاب والمعلمين الذين يستخدمون منصتنا لتحقيق أهدافهم التعليمية
          </p>
          
          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href={profile?.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student'}
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center"
              >
                الذهاب إلى لوحة التحكم
              </Link>
              <Link 
                href="/services"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-200 inline-flex items-center justify-center"
              >
                تصفح الخدمات
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/auth/signup"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center"
              >
                إنشاء حساب جديد
              </Link>
              <Link 
                href="/auth/signin"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-all duration-200 inline-flex items-center justify-center"
              >
                تسجيل الدخول
              </Link>
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  )
}