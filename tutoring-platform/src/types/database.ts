// أنواع البيانات الأساسية للمشروع

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          email: string
          role: 'teacher' | 'student'
          phone?: string
          avatar_url?: string
          bio?: string
          expertise?: string[]
          is_banned: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          role: 'teacher' | 'student'
          phone?: string
          avatar_url?: string
          bio?: string
          expertise?: string[]
          is_banned?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          role?: 'teacher' | 'student'
          phone?: string
          avatar_url?: string
          bio?: string
          expertise?: string[]
          is_banned?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      services: {
        Row: {
          id: string
          teacher_id: string
          title: string
          description?: string
          subject: string
          duration_minutes: number
          price: number
          type: 'video_call' | 'audio_only'
          available_times?: Json
          is_active: boolean
          max_students: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          teacher_id: string
          title: string
          description?: string
          subject: string
          duration_minutes: number
          price: number
          type: 'video_call' | 'audio_only'
          available_times?: Json
          is_active?: boolean
          max_students?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          teacher_id?: string
          title?: string
          description?: string
          subject?: string
          duration_minutes?: number
          price?: number
          type?: 'video_call' | 'audio_only'
          available_times?: Json
          is_active?: boolean
          max_students?: number
          created_at?: string
          updated_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          service_id: string
          student_id: string
          teacher_id: string
          scheduled_at: string
          status: 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled'
          payment_status: 'pending' | 'approved' | 'rejected'
          jitsi_room_id?: string
          notes?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          service_id: string
          student_id: string
          teacher_id: string
          scheduled_at: string
          status?: 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled'
          payment_status?: 'pending' | 'approved' | 'rejected'
          jitsi_room_id?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          service_id?: string
          student_id?: string
          teacher_id?: string
          scheduled_at?: string
          status?: 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled'
          payment_status?: 'pending' | 'approved' | 'rejected'
          jitsi_room_id?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
      }
      payment_receipts: {
        Row: {
          id: string
          booking_id: string
          student_id: string
          receipt_url: string
          amount: number
          payment_method?: string
          status: 'pending' | 'approved' | 'rejected'
          notes?: string
          reviewed_at?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          booking_id: string
          student_id: string
          receipt_url: string
          amount: number
          payment_method?: string
          status?: 'pending' | 'approved' | 'rejected'
          notes?: string
          reviewed_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          booking_id?: string
          student_id?: string
          receipt_url?: string
          amount?: number
          payment_method?: string
          status?: 'pending' | 'approved' | 'rejected'
          notes?: string
          reviewed_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      room_sessions: {
        Row: {
          id: string
          booking_id: string
          jitsi_room_id: string
          started_at: string
          ended_at?: string
          participants_count: number
          created_at: string
        }
        Insert: {
          id?: string
          booking_id: string
          jitsi_room_id: string
          started_at?: string
          ended_at?: string
          participants_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          booking_id?: string
          jitsi_room_id?: string
          started_at?: string
          ended_at?: string
          participants_count?: number
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// أنواع إضافية للواجهة الأمامية
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Service = Database['public']['Tables']['services']['Row']
export type Booking = Database['public']['Tables']['bookings']['Row']
export type PaymentReceipt = Database['public']['Tables']['payment_receipts']['Row']
export type RoomSession = Database['public']['Tables']['room_sessions']['Row']

export type UserRole = 'teacher' | 'student'
export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled'
export type PaymentStatus = 'pending' | 'approved' | 'rejected'
export type ServiceType = 'video_call' | 'audio_only'

export interface User {
  id: string
  email: string
  role: UserRole
  profile?: Profile
}