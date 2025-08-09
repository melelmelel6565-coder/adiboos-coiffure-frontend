'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { user, profile, signOut } = useAuth()

  return (
    <nav className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="page-container">
        <div className="flex justify-between items-center h-16">
          {/* الشعار */}
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              موقع الدروس الخصوصية
            </span>
          </Link>

          {/* قائمة التنقل */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <Link 
              href="/"
              className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              الرئيسية
            </Link>
            <Link 
              href="/services"
              className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              الخدمات
            </Link>
            {user && (
              <Link 
                href={profile?.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student'}
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
              >
                لوحة التحكم
              </Link>
            )}
          </div>

          {/* أزرار المصادقة والأوضاع */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <ThemeToggle />
            
            {user ? (
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  مرحبا، {profile?.name || user.email}
                </span>
                <button
                  onClick={signOut}
                  className="text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  خروج
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Link 
                  href="/auth/signin"
                  className="text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium transition-colors"
                >
                  دخول
                </Link>
                <Link 
                  href="/auth/signup"
                  className="btn-primary"
                >
                  إنشاء حساب
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}