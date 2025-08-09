import Link from 'next/link'
import type { Service } from '@/types/database'

interface ServicesGridProps {
  services: Service[]
}

export default function ServicesGrid({ services }: ServicesGridProps) {
  if (!services.length) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          لا توجد خدمات متاحة حالياً
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          يرجى المحاولة لاحقاً
        </p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  )
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="card-hover group cursor-pointer transform transition-all duration-200 hover:scale-105">
      {/* رأس البطاقة */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            {service.subject}
          </p>
        </div>
        <div className="flex-shrink-0 mr-4">
          {service.type === 'video_call' ? (
            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
          ) : (
            <div className="w-10 h-10 bg-secondary-100 dark:bg-secondary-900/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
          )}
        </div>
      </div>
      
      {/* وصف موجز */}
      {service.description && (
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
          {service.description}
        </p>
      )}
      
      {/* معلومات الخدمة */}
      <div className="flex items-center justify-between text-sm mb-4">
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {service.duration_minutes} دقيقة
        </div>
        <div className="text-gray-600 dark:text-gray-300">
          نوع: {service.type === 'video_call' ? 'فيديو' : 'صوت فقط'}
        </div>
      </div>
      
      {/* السعر وزر الحجز */}
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {service.price} د.ت
        </div>
        <Link 
          href={`/services/${service.id}`}
          className="btn-primary text-sm px-4 py-2 transform transition-all duration-200 hover:scale-105"
        >
          عرض التفاصيل
        </Link>
      </div>
      
      {/* مؤشر نشاط الخدمة */}
      <div className="absolute top-4 left-4">
        <div className={`w-3 h-3 rounded-full ${service.is_active ? 'bg-green-400' : 'bg-red-400'}`} title={service.is_active ? 'متاحة' : 'غير متاحة'}></div>
      </div>
    </div>
  )
}