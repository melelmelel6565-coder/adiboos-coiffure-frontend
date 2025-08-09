'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import type { Service } from '@/types/database'

// مكونات الواجهة
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ServicesGrid from '@/components/ui/ServicesGrid'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function ServicesPage() {
  const { user } = useAuth()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedType, setSelectedType] = useState('')

  const subjects = ['', 'الرياضيات', 'الفيزياء', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية']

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

      if (error) throw error
      setServices(data || [])
    } catch (error) {
      console.error('خطأ في تحميل الخدمات:', error)
    } finally {
      setLoading(false)
    }
  }

  // تصفية الخدمات
  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = !selectedSubject || service.subject === selectedSubject
    const matchesType = !selectedType || service.type === selectedType

    return matchesSearch && matchesSubject && matchesType
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      {/* رأس الصفحة */}
      <section className="section-padding">
        <div className="page-container">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              جميع الخدمات التعليمية
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              اكتشف مجموعة واسعة من الدروس الخصوصية المتاحة مع أفضل المعلمين المتخصصين في تونس
            </p>
          </div>
          
          {/* قسم البحث والتصفية */}
          <div className="card mb-8">
            <div className="grid md:grid-cols-4 gap-6">
              {/* بحث في النص */}
              <div>
                <label htmlFor="search" className="form-label">
                  ابحث في الخدمات
                </label>
                <input
                  id="search"
                  type="text"
                  className="form-input"
                  placeholder="ابحث عن الدروس..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              {/* تصفية بالمادة */}
              <div>
                <label htmlFor="subject" className="form-label">
                  المادة الدراسية
                </label>
                <select
                  id="subject"
                  className="form-input"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                >
                  <option value="">جميع المواد</option>
                  {subjects.slice(1).map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
              
              {/* تصفية بنوع الدرس */}
              <div>
                <label htmlFor="type" className="form-label">
                  نوع الدرس
                </label>
                <select
                  id="type"
                  className="form-input"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">جميع الأنواع</option>
                  <option value="video_call">فيديو مباشر</option>
                  <option value="audio_only">صوت فقط</option>
                </select>
              </div>
              
              {/* زر مسح الفلاتر */}
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedSubject('')
                    setSelectedType('')
                  }}
                  className="btn-outline w-full"
                >
                  مسح الفلاتر
                </button>
              </div>
            </div>
          </div>
          
          {/* عدد النتائج */}
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-300">
              تم العثور على {filteredServices.length} خدمة من أصل {services.length}
            </p>
          </div>
          
          {/* قائمة الخدمات */}
          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" text="جارٍ تحميل الخدمات..." />
            </div>
          ) : (
            <ServicesGrid services={filteredServices} />
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  )
}