import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

// Create a single instance of the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          title: string
          description: string
          avatar_url: string
          resume_url: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          title: string
          description: string
          avatar_url: string
          resume_url: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          title?: string
          description?: string
          avatar_url?: string
          resume_url?: string
          created_at?: string
          updated_at?: string
        }
      }
      social_links: {
        Row: {
          id: string
          platform: string
          url: string
          icon: string
          order_index: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          platform: string
          url: string
          icon: string
          order_index: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          platform?: string
          url?: string
          icon?: string
          order_index?: number
          created_at?: string
          updated_at?: string
        }
      }
      about_sections: {
        Row: {
          id: string
          title: string
          content: string
          order_index: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          order_index: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          order_index?: number
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          description: string
          long_description: string
          image_url: string
          tech_stack: string[]
          category: string
          status: string
          year: string
          github_url: string
          live_url: string
          featured: boolean
          stats: {
            views: string
            stars: string
            users: string
          }
          order_index: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          long_description: string
          image_url: string
          tech_stack: string[]
          category: string
          status: string
          year: string
          github_url: string
          live_url: string
          featured: boolean
          stats: {
            views: string
            stars: string
            users: string
          }
          order_index: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          long_description?: string
          image_url?: string
          tech_stack?: string[]
          category?: string
          status?: string
          year?: string
          github_url?: string
          live_url?: string
          featured?: boolean
          stats?: {
            views: string
            stars: string
            users: string
          }
          order_index?: number
          created_at?: string
          updated_at?: string
        }
      }
      stats: {
        Row: {
          id: string
          label: string
          value: number
          suffix: string
          icon: string
          order_index: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          label: string
          value: number
          suffix: string
          icon: string
          order_index: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          label?: string
          value?: number
          suffix?: string
          icon?: string
          order_index?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

// Type exports for easier use
export type Profile = Database['public']['Tables']['profiles']['Row']
export type SocialLink = Database['public']['Tables']['social_links']['Row']
export type AboutSection = Database['public']['Tables']['about_sections']['Row']
export type Project = Database['public']['Tables']['projects']['Row']
export type Stat = Database['public']['Tables']['stats']['Row']

export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type SocialLinkInsert = Database['public']['Tables']['social_links']['Insert']
export type AboutSectionInsert = Database['public']['Tables']['about_sections']['Insert']
export type ProjectInsert = Database['public']['Tables']['projects']['Insert']
export type StatInsert = Database['public']['Tables']['stats']['Insert']

export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']
export type SocialLinkUpdate = Database['public']['Tables']['social_links']['Update']
export type AboutSectionUpdate = Database['public']['Tables']['about_sections']['Update']
export type ProjectUpdate = Database['public']['Tables']['projects']['Update']
export type StatUpdate = Database['public']['Tables']['stats']['Update']
