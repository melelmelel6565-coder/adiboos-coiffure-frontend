'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function DashboardPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/auth/signin')
        return
      }
      
      // توجيه بناء على نوع المستخدم
      if (profile?.role === 'teacher') {
        router.push('/dashboard/teacher')
      } else if (profile?.role === 'student') {
        router.push('/dashboard/student')
      } else {
        // في حالة عدم تحديد الدور بعد
        router.push('/')
      }
    }
  }, [user, profile, loading, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-gray-900 dark:to-gray-800">
      <LoadingSpinner size="lg" text="جارٍ تحميل لوحة التحكم..." />
    </div>
  )
}