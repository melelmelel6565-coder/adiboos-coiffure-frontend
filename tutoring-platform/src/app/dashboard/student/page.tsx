'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import type { Booking, PaymentReceipt, Service } from '@/types/database'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function StudentDashboard() {
  const { user, profile } = useAuth()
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
      
      // تحميل الحجوزات
      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('*')
        .eq('student_id', user?.id)
        .order('created_at', { ascending: false })
      
      // تحميل الإيصالات
      const { data: receiptsData } = await supabase
        .from('payment_receipts')
        .select('*')
        .eq('student_id', user?.id)
        .order('created_at', { ascending: false })
      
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
            مرحباً بك {profile?.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            إدارة حجوزاتك ودروسك الخصوصية
          </p>
        </div>
        
        {/* الإحصائيات السريعة */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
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
              {bookings.filter(b => b.status === 'pending').length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">حجوزات بانتظار الموافقة</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {bookings.filter(b => b.status === 'completed').length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">دروس مكتملة</div>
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
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'bookings'
                  ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              حجوزاتي
            </button>
            <button
              onClick={() => setActiveTab('receipts')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'receipts'
                  ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              إيصالاتي
            </button>
          </div>
          
          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  نظرة عامة على نشاطك التعليمي
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="card">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                      الحجوزات القادمة
                    </h4>
                    {bookings.filter(b => new Date(b.scheduled_at) > new Date() && b.status === 'confirmed').length > 0 ? (
                      <div className="space-y-2">
                        {bookings
                          .filter(b => new Date(b.scheduled_at) > new Date() && b.status === 'confirmed')
                          .slice(0, 3)
                          .map(booking => (
                            <div key={booking.id} className="text-sm text-gray-600 dark:text-gray-300">
                              {new Date(booking.scheduled_at).toLocaleDateString('ar')} - درس مؤكد
                            </div>
                          ))
                        }
                      </div>
                    ) : (
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        لا توجد حجوزات قادمة
                      </p>
                    )}
                  </div>
                  
                  <div className="card">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                      عمليات حديثة
                    </h4>
                    <div className="space-y-2">
                      <div className="text-sm text-green-600 dark:text-green-400">
                        تم قبول إيصال الدفع ✓
                      </div>
                      <div className="text-sm text-blue-600 dark:text-blue-400">
                        تم تأكيد الحجز ✓
                      </div>
                      <div className="text-sm text-primary-600 dark:text-primary-400">
                        حجز جديد تم إرساله ✓
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'bookings' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    حجوزاتي
                  </h3>
                  <button className="btn-primary">
                    حجز درس جديد
                  </button>
                </div>
                
                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map(booking => (
                      <div key={booking.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                حجز رقم {booking.id.slice(0, 8)}
                              </h4>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                booking.status === 'confirmed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                                booking.status === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                                'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                              }`}>
                                {booking.status === 'confirmed' ? 'مؤكد' :
                                 booking.status === 'pending' ? 'بانتظار الموافقة' :
                                 booking.status === 'rejected' ? 'مرفوض' : booking.status}
                              </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                              موعد الدرس: {new Date(booking.scheduled_at).toLocaleString('ar')}
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">
                              حالة الدفع: 
                              <span className={`mr-1 ${
                                booking.payment_status === 'approved' ? 'text-green-600' :
                                booking.payment_status === 'pending' ? 'text-yellow-600' :
                                'text-red-600'
                              }`}>
                                {booking.payment_status === 'approved' ? 'تم القبول' :
                                 booking.payment_status === 'pending' ? 'بانتظار المراجعة' : 'مرفوض'}
                              </span>
                            </p>
                          </div>
                          <div className="flex space-x-2 rtl:space-x-reverse">
                            {booking.status === 'confirmed' && booking.jitsi_room_id && (
                              <button className="btn-primary text-sm px-3 py-1">
                                دخول الغرفة
                              </button>
                            )}
                            {booking.payment_status === 'pending' && (
                              <button className="btn-outline text-sm px-3 py-1">
                                رفع إيصال
                              </button>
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
                    <button className="btn-primary mt-4">
                      احجز درسك الأول
                    </button>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'receipts' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  إيصالات الدفع
                </h3>
                
                {receipts.length > 0 ? (
                  <div className="space-y-4">
                    {receipts.map(receipt => (
                      <div key={receipt.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                إيصال بقيمة {receipt.amount} د.ت
                              </h4>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                receipt.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                                receipt.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                                'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                              }`}>
                                {receipt.status === 'approved' ? 'مقبول' :
                                 receipt.status === 'pending' ? 'بانتظار المراجعة' : 'مرفوض'}
                              </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                              تاريخ الرفع: {new Date(receipt.created_at).toLocaleDateString('ar')}
                            </p>
                            {receipt.payment_method && (
                              <p className="text-gray-600 dark:text-gray-300 text-sm">
                                طريقة الدفع: {receipt.payment_method}
                              </p>
                            )}
                          </div>
                          <div className="flex space-x-2 rtl:space-x-reverse">
                            <button className="btn-outline text-sm px-3 py-1">
                              عرض الإيصال
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600 dark:text-gray-300">
                      لا توجد إيصالات مرفوعة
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