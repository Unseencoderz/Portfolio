import { useState, useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { 
  profileApi, 
  socialLinksApi, 
  aboutSectionsApi, 
  projectsApi, 
  statsApi 
} from '@/lib/api'
import type { Profile, SocialLink, AboutSection, Project, Stat } from '@/lib/supabase'

// Profile hook
export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.get,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

// Social links hook
export const useSocialLinks = () => {
  return useQuery({
    queryKey: ['social-links'],
    queryFn: socialLinksApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

// About sections hook
export const useAboutSections = () => {
  return useQuery({
    queryKey: ['about-sections'],
    queryFn: aboutSectionsApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

// Projects hooks
export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: projectsApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

export const useFeaturedProjects = () => {
  return useQuery({
    queryKey: ['projects', 'featured'],
    queryFn: projectsApi.getFeatured,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

export const useProjectsByCategory = (category: string) => {
  return useQuery({
    queryKey: ['projects', 'category', category],
    queryFn: () => projectsApi.getByCategory(category),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
    enabled: !!category
  })
}

export const useProjectCount = () => {
  return useQuery({
    queryKey: ['projects', 'count'],
    queryFn: projectsApi.getTotalCount,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

// Stats hook
export const useStats = () => {
  return useQuery({
    queryKey: ['stats'],
    queryFn: statsApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  })
}

// Combined portfolio data hook
export const usePortfolioData = () => {
  const profile = useProfile()
  const socialLinks = useSocialLinks()
  const aboutSections = useAboutSections()
  const projects = useProjects()
  const stats = useStats()

  const isLoading = profile.isLoading || socialLinks.isLoading || 
                   aboutSections.isLoading || projects.isLoading || stats.isLoading

  const isError = profile.isError || socialLinks.isError || 
                 aboutSections.isError || projects.isError || stats.isError

  const error = profile.error || socialLinks.error || 
               aboutSections.error || projects.error || stats.error

  return {
    profile: profile.data,
    socialLinks: socialLinks.data || [],
    aboutSections: aboutSections.data || [],
    projects: projects.data || [],
    stats: stats.data || [],
    isLoading,
    isError,
    error
  }
}

// Admin mutation hooks
export const useProfileMutation = () => {
  const queryClient = useQueryClient()
  
  return {
    updateProfile: async (updates: Parameters<typeof profileApi.update>[0]) => {
      const result = await profileApi.update(updates)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['profile'] })
      }
      return result
    }
  }
}

export const useSocialLinksMutation = () => {
  const queryClient = useQueryClient()
  
  return {
    createLink: async (link: Parameters<typeof socialLinksApi.create>[0]) => {
      const result = await socialLinksApi.create(link)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['social-links'] })
      }
      return result
    },
    updateLink: async (id: string, updates: Parameters<typeof socialLinksApi.update>[1]) => {
      const result = await socialLinksApi.update(id, updates)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['social-links'] })
      }
      return result
    },
    deleteLink: async (id: string) => {
      const result = await socialLinksApi.delete(id)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['social-links'] })
      }
      return result
    }
  }
}

export const useAboutSectionsMutation = () => {
  const queryClient = useQueryClient()
  
  return {
    createSection: async (section: Parameters<typeof aboutSectionsApi.create>[0]) => {
      const result = await aboutSectionsApi.create(section)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['about-sections'] })
      }
      return result
    },
    updateSection: async (id: string, updates: Parameters<typeof aboutSectionsApi.update>[1]) => {
      const result = await aboutSectionsApi.update(id, updates)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['about-sections'] })
      }
      return result
    },
    deleteSection: async (id: string) => {
      const result = await aboutSectionsApi.delete(id)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['about-sections'] })
      }
      return result
    }
  }
}

export const useProjectsMutation = () => {
  const queryClient = useQueryClient()
  
  return {
    createProject: async (project: Parameters<typeof projectsApi.create>[0]) => {
      const result = await projectsApi.create(project)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['projects'] })
      }
      return result
    },
    updateProject: async (id: string, updates: Parameters<typeof projectsApi.update>[1]) => {
      const result = await projectsApi.update(id, updates)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['projects'] })
      }
      return result
    },
    deleteProject: async (id: string) => {
      const result = await projectsApi.delete(id)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['projects'] })
      }
      return result
    }
  }
}

export const useStatsMutation = () => {
  const queryClient = useQueryClient()
  
  return {
    createStat: async (stat: Parameters<typeof statsApi.create>[0]) => {
      const result = await statsApi.create(stat)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['stats'] })
      }
      return result
    },
    updateStat: async (id: string, updates: Parameters<typeof statsApi.update>[1]) => {
      const result = await statsApi.update(id, updates)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['stats'] })
      }
      return result
    },
    deleteStat: async (id: string) => {
      const result = await statsApi.delete(id)
      if (result) {
        queryClient.invalidateQueries({ queryKey: ['stats'] })
      }
      return result
    }
  }
}
