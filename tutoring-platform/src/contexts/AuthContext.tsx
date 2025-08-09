'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User as SupabaseUser } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import type { Profile, UserRole } from '@/types/database'
import toast from 'react-hot-toast'

interface AuthContextType {
  user: SupabaseUser | null
  profile: Profile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, userData: { name: string; role: UserRole }) => Promise<void>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  // تحميل المستخدم عند بدء التطبيق
  useEffect(() => {
    async function loadUser() {
      try {
        setLoading(true)
        const { data: { user: currentUser } } = await supabase.auth.getUser()
        setUser(currentUser)

        if (currentUser) {
          await loadProfile(currentUser.id)
        }
      } catch (error) {
        console.error('خطأ في تحميل المستخدم:', error)
        toast.error('خطأ في تحميل بيانات المستخدم')
      } finally {
        setLoading(false)
      }
    }

    loadUser()

    // إعداد مستمع حالة المصادقة
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        // الحفاظ على بساطة الكود - عدم استخدام async داخل callback
        setUser(session?.user || null)
        
        // تحميل الملف الشخصي بطريقة منفصلة
        if (session?.user) {
          loadProfile(session.user.id)
        } else {
          setProfile(null)
        }
        
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  // تحميل ملف المستخدم الشخصي
  async function loadProfile(userId: string) {
    try {
      const { data: profileData, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle()

      if (error && error.code !== 'PGRST116') {
        throw error
      }

      setProfile(profileData)
    } catch (error) {
      console.error('خطأ في تحميل الملف الشخصي:', error)
    }
  }

  // تسجيل الدخول
  async function signIn(email: string, password: string) {
    try {
      setLoading(true)
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error

      toast.success('تم تسجيل الدخول بنجاح')
    } catch (error: any) {
      console.error('خطأ في تسجيل الدخول:', error)
      toast.error(error.message || 'خطأ في تسجيل الدخول')
      throw error
    } finally {
      setLoading(false)
    }
  }

  // إنشاء حساب جديد
  async function signUp(email: string, password: string, userData: { name: string; role: UserRole }) {
    try {
      setLoading(true)
      
      // تسجيل مع Supabase Auth
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: userData.name,
            role: userData.role
          }
        }
      })

      if (signUpError) throw signUpError

      // إنشاء ملف شخصي
      if (data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            name: userData.name,
            email: email,
            role: userData.role
          })

        if (profileError) {
          console.error('خطأ في إنشاء الملف الشخصي:', profileError)
        }
      }

      toast.success('تم إنشاء الحساب بنجاح')
    } catch (error: any) {
      console.error('خطأ في إنشاء الحساب:', error)
      toast.error(error.message || 'خطأ في إنشاء الحساب')
      throw error
    } finally {
      setLoading(false)
    }
  }

  // تسجيل الخروج
  async function signOut() {
    try {
      setLoading(true)
      const { error } = await supabase.auth.signOut()
      if (error) throw error

      setUser(null)
      setProfile(null)
      toast.success('تم تسجيل الخروج بنجاح')
    } catch (error: any) {
      console.error('خطأ في تسجيل الخروج:', error)
      toast.error(error.message || 'خطأ في تسجيل الخروج')
    } finally {
      setLoading(false)
    }
  }

  // تحديث الملف الشخصي
  async function updateProfile(updates: Partial<Profile>) {
    try {
      if (!user) {
        throw new Error('يجب تسجيل الدخول أولاً')
      }

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .maybeSingle()

      if (error) throw error

      if (data) {
        setProfile(data)
        toast.success('تم تحديث الملف الشخصي بنجاح')
      }
    } catch (error: any) {
      console.error('خطأ في تحديث الملف الشخصي:', error)
      toast.error(error.message || 'خطأ في تحديث الملف الشخصي')
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      signIn,
      signUp,
      signOut,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth يجب أن يستخدم داخل AuthProvider')
  }
  return context
}