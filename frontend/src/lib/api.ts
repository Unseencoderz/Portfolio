import { supabase } from './supabase'
import type { 
  Profile, 
  SocialLink, 
  AboutSection, 
  Project, 
  Stat,
  ProfileUpdate,
  SocialLinkUpdate,
  AboutSectionUpdate,
  ProjectUpdate,
  StatUpdate
} from './supabase'

// Profile API
export const profileApi = {
  async get(): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .maybeSingle()
    
    if (error) {
      console.error('Error fetching profile:', error)
      return null
    }
    
    return data
  },

  async update(updates: ProfileUpdate): Promise<Profile | null> {
    // First get the profile to get its ID
    const existingProfile = await this.get()
    if (!existingProfile) {
      console.error('No profile found to update')
      return null
    }

    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', existingProfile.id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating profile:', error)
      return null
    }
    
    return data
  }
}

// Social Links API
export const socialLinksApi = {
  async getAll(): Promise<SocialLink[]> {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .order('order_index', { ascending: true })
    
    if (error) {
      console.error('Error fetching social links:', error)
      return []
    }
    
    return data || []
  },

  async create(link: Omit<SocialLink, 'id' | 'created_at' | 'updated_at'>): Promise<SocialLink | null> {
    const { data, error } = await supabase
      .from('social_links')
      .insert(link)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error creating social link:', error)
      return null
    }
    
    return data
  },

  async update(id: string, updates: SocialLinkUpdate): Promise<SocialLink | null> {
    const { data, error } = await supabase
      .from('social_links')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error updating social link:', error)
      return null
    }
    
    return data
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('social_links')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting social link:', error)
      return false
    }
    
    return true
  }
}

// About Sections API
export const aboutSectionsApi = {
  async getAll(): Promise<AboutSection[]> {
    const { data, error } = await supabase
      .from('about_sections')
      .select('*')
      .order('order_index', { ascending: true })
    
    if (error) {
      console.error('Error fetching about sections:', error)
      return []
    }
    
    return data || []
  },

  async create(section: Omit<AboutSection, 'id' | 'created_at' | 'updated_at'>): Promise<AboutSection | null> {
    const { data, error } = await supabase
      .from('about_sections')
      .insert(section)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error creating about section:', error)
      return null
    }
    
    return data
  },

  async update(id: string, updates: AboutSectionUpdate): Promise<AboutSection | null> {
    const { data, error } = await supabase
      .from('about_sections')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error updating about section:', error)
      return null
    }
    
    return data
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('about_sections')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting about section:', error)
      return false
    }
    
    return true
  }
}

// Projects API
export const projectsApi = {
  async getAll(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('order_index', { ascending: true })
    
    if (error) {
      console.error('Error fetching projects:', error)
      return []
    }
    
    return data || []
  },

  async getFeatured(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('featured', true)
      .order('order_index', { ascending: true })
    
    if (error) {
      console.error('Error fetching featured projects:', error)
      return []
    }
    
    return data || []
  },

  async getByCategory(category: string): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('category', category)
      .order('order_index', { ascending: true })
    
    if (error) {
      console.error('Error fetching projects by category:', error)
      return []
    }
    
    return data || []
  },

  async getTotalCount(): Promise<number> {
    const { count, error } = await supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
    
    if (error) {
      console.error('Error fetching project count:', error)
      return 0
    }
    
    return count || 0
  },

  async create(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error creating project:', error)
      return null
    }
    
    return data
  },

  async update(id: string, updates: ProjectUpdate): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error updating project:', error)
      return null
    }
    
    return data
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting project:', error)
      return false
    }
    
    return true
  }
}

// Stats API
export const statsApi = {
  async getAll(): Promise<Stat[]> {
    const { data, error } = await supabase
      .from('stats')
      .select('*')
      .order('order_index', { ascending: true })
    
    if (error) {
      console.error('Error fetching stats:', error)
      return []
    }
    
    return data || []
  },

  async create(stat: Omit<Stat, 'id' | 'created_at' | 'updated_at'>): Promise<Stat | null> {
    const { data, error } = await supabase
      .from('stats')
      .insert(stat)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error creating stat:', error)
      return null
    }
    
    return data
  },

  async update(id: string, updates: StatUpdate): Promise<Stat | null> {
    const { data, error } = await supabase
      .from('stats')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .maybeSingle()
    
    if (error) {
      console.error('Error updating stat:', error)
      return null
    }
    
    return data
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('stats')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting stat:', error)
      return false
    }
    
    return true
  }
}

// Authentication API
export const authApi = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    
    if (error) {
      console.error('Error signing in:', error)
      return { data: null, error }
    }
    
    return { data, error: null }
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      console.error('Error signing out:', error)
      return { error }
    }
    
    return { error: null }
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error) {
      console.error('Error getting current user:', error)
      return { user: null, error }
    }
    
    return { user, error: null }
  },

  async isAdmin(): Promise<boolean> {
    const { user } = await this.getCurrentUser()
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL
    
    return user?.email === adminEmail
  }
}
