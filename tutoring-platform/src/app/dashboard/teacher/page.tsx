'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import type { Service, Booking, PaymentReceipt } from '@/types/database'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function TeacherDashboard() {
  const { user, profile } = useAuth()
  const [services, setServices] = useState<Service[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [receipts, setReceipts] = useState<PaymentReceipt[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (user) {
      loadDashboardData()
    }
  }, [user])

  async function loadDashboardData() {
    try {
      setLoading(true)
      
      // تحميل الخدمات
      const { data: servicesData } = await supabase
        .from('services')
        .select('*')
        .eq('teacher_id', user?.id)
        .order('created_at', { ascending: false })
      
      // تحميل الحجوزات
      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('*')
        .eq('teacher_id', user?.id)
        .order('created_at', { ascending: false })
      
      // تحميل الإيصالات
      const { data: receiptsData } = await supabase
        .from('payment_receipts')
        .select('*')
        .order('created_at', { ascending: false })
      
      setServices(servicesData || [])
      setBookings(bookingsData || [])
      setReceipts(receiptsData || [])
    } catch (error) {
      console.error('خطأ في تحميل بيانات لوحة التحكم:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-gray-900 dark:to-gray-800">
        <LoadingSpinner size="lg" text="جارٍ تحميل لوحة التحكم..." />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      <div className="page-container py-8">
        {/* الترحيب */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            مرحباً بك يا أستاذ {profile?.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            إدارة خدماتك التعليمية وحجوزات طلابك
          </p>
        </div>
        
        {/* الإحصائيات السريعة */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {services.length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">إجمالي الخدمات</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
              {bookings.length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">إجمالي الحجوزات</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {bookings.filter(b => b.status === 'confirmed').length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">حجوزات مؤكدة</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
              {receipts.filter(r => r.status === 'pending').length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">إيصالات بانتظار المراجعة</div>
          </div>
        </div>
        
        {/* علامات التبويب */}
        <div className="card mb-8">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              نظرة عامة
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'services'
                  ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              إدارة الخدمات
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'bookings'
                  ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              إدارة الحجوزات
            </button>
            <button
              onClick={() => setActiveTab('receipts')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'receipts'
                  ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              مراجعة الإيصالات
            </button>
          </div>
          
          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  نظرة عامة على نشاطك التعليمي
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  هذا القسم قيد التطوير. يرجى استخدام علامات التبويب الأخرى لإدارة خدماتك.
                </p>
              </div>
            )}
            
            {activeTab === 'services' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    خدماتي التعليمية
                  </h3>
                  <button className="btn-primary">
                    إضافة خدمة جديدة
                  </button>
                </div>
                
                {services.length > 0 ? (
                  <div className="space-y-4">
                    {services.map(service => (
                      <div key={service.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {service.title}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                              {service.subject} • {service.duration_minutes} دقيقة • {service.price} د.ت
                            </p>
                          </div>
                          <div className="flex space-x-2 rtl:space-x-reverse">
                            <button className="btn-outline text-sm px-3 py-1">
                              تعديل
                            </button>
                            <button className="text-red-600 hover:text-red-700 text-sm px-3 py-1">
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600 dark:text-gray-300">
                      لم تقم بإضافة أي خدمة حتى الآن
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'bookings' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  إدارة الحجوزات
                </h3>
                
                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map(booking => (
                      <div key={booking.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              حجز رقم {booking.id.slice(0, 8)}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                              الحالة: {booking.status} • حالة الدفع: {booking.payment_status}
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">
                              موعد الدرس: {new Date(booking.scheduled_at).toLocaleString('ar')}
                            </p>
                          </div>
                          <div className="flex space-x-2 rtl:space-x-reverse">
                            {booking.status === 'pending' && (
                              <>
                                <button className="btn-primary text-sm px-3 py-1">
                                  قبول
                                </button>
                                <button className="btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white text-sm px-3 py-1">
                                  رفض
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600 dark:text-gray-300">
                      لا توجد حجوزات حتى الآن
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'receipts' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  مراجعة إيصالات الدفع
                </h3>
                
                {receipts.length > 0 ? (
                  <div className="space-y-4">
                    {receipts.map(receipt => (
                      <div key={receipt.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              إيصال بقيمة {receipt.amount} د.ت
                            </h4>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                              الحالة: {receipt.status}
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">
                              تاريخ الرفع: {new Date(receipt.created_at).toLocaleDateString('ar')}
                            </p>
                          </div>
                          <div className="flex space-x-2 rtl:space-x-reverse">
                            <button className="btn-outline text-sm px-3 py-1">
                              عرض الإيصال
                            </button>
                            {receipt.status === 'pending' && (
                              <>
                                <button className="btn-primary text-sm px-3 py-1">
                                  موافقة
                                </button>
                                <button className="btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white text-sm px-3 py-1">
                                  رفض
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600 dark:text-gray-300">
                      لا توجد إيصالات للمراجعة
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}