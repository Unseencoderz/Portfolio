import { supabase } from './supabase'

// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME

export interface CloudinaryUploadResponse {
  public_id: string
  secure_url: string
  width: number
  height: number
  format: string
  resource_type: string
}

export interface CloudinaryUploadOptions {
  folder?: string
  transformation?: string
  public_id?: string
}

export interface CloudinarySignatureResponse {
  signature: string
  timestamp: number
  api_key: string
  cloud_name: string
  folder?: string
  transformation?: string
}

export const cloudinaryService = {
  // Get signed upload parameters from Supabase Edge Function
  async getSignedUploadParams(folder?: string, transformation?: string): Promise<CloudinarySignatureResponse | null> {
    const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
    
    if (!SUPABASE_URL) {
      console.error('Supabase URL not configured')
      return null
    }
    
    try {
      // Get the current session and access token
      const { data: { session } } = await supabase.auth.getSession()
      const token = session?.access_token
      
      if (!token) {
        console.error('No valid session found. User must be logged in.')
        return null
      }
      
      const response = await fetch(`https://htytyeafutglpjifeogh.supabase.co/functions/v1/dynamic-worker`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Use the session token instead of anon key
        },
        body: JSON.stringify({ folder, transformation })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(`Failed to get signature: ${errorData.error || response.statusText}`)
      }

      const result = await response.json()
      if (!result.success) {
        throw new Error(result.error || 'Failed to get signature')
      }

      console.log('Successfully obtained signed upload parameters')
      return result
    } catch (error) {
      console.error('Error getting signed upload parameters:', error)
      return null
    }
  },

  // Upload image to Cloudinary using signed upload
  async uploadImage(
    file: File, 
    options: CloudinaryUploadOptions = {}
  ): Promise<CloudinaryUploadResponse | null> {
    if (!CLOUDINARY_CLOUD_NAME) {
      console.error('Cloudinary cloud name not configured')
      return null
    }

    try {
      // Get signed upload parameters
      const signatureData = await this.getSignedUploadParams(options.folder, options.transformation)
      if (!signatureData) {
        console.error('Failed to get signed upload parameters')
        return null
      }

      // Prepare form data for upload
      const formData = new FormData()
      formData.append('file', file)
      formData.append('signature', signatureData.signature)
      formData.append('timestamp', signatureData.timestamp.toString())
      formData.append('api_key', signatureData.api_key)
      
      // Add folder if specified
      if (options.folder) {
        formData.append('folder', options.folder)
      }
      
      // Add transformation if specified
      if (options.transformation) {
        formData.append('transformation', options.transformation)
      }
      
      // Add public_id if specified
      if (options.public_id) {
        formData.append('public_id', options.public_id)
      }

      // Upload to Cloudinary
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${signatureData.cloud_name}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      )

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(`Upload failed: ${errorData.error?.message || response.statusText}`)
      }

      const data = await response.json()
      console.log('Successfully uploaded image to Cloudinary:', data.public_id)
      return data
    } catch (error) {
      console.error('Error uploading to Cloudinary:', error)
      return null
    }
  },

  // Generate optimized image URL
  getOptimizedImageUrl(
    publicId: string, 
    width?: number, 
    height?: number, 
    quality: string = 'auto',
    format: string = 'auto'
  ): string {
    if (!CLOUDINARY_CLOUD_NAME) {
      console.error('Cloudinary cloud name not configured')
      return publicId // Return original URL if not configured
    }

    let transformation = `q_${quality},f_${format}`
    
    if (width) {
      transformation += `,w_${width}`
    }
    
    if (height) {
      transformation += `,h_${height}`
    }

    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformation}/${publicId}`
  },

  // Delete image from Cloudinary
  async deleteImage(publicId: string): Promise<boolean> {
    if (!CLOUDINARY_CLOUD_NAME) {
      console.error('Cloudinary cloud name not configured')
      return false
    }

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/destroy`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            public_id: publicId
          })
        }
      )

      if (!response.ok) {
        throw new Error(`Delete failed: ${response.statusText}`)
      }

      return true
    } catch (error) {
      console.error('Error deleting from Cloudinary:', error)
      return false
    }
  },

  // Extract public ID from Cloudinary URL
  extractPublicId(url: string): string | null {
    const regex = /\/v\d+\/(.+)$/
    const match = url.match(regex)
    return match ? match[1] : null
  }
}

// Hook for image optimization
export const useImageOptimization = () => {
  const getOptimizedUrl = (
    url: string, 
    width?: number, 
    height?: number, 
    quality: string = 'auto'
  ) => {
    // If it's a Cloudinary URL, optimize it
    if (url.includes('cloudinary.com')) {
      const publicId = cloudinaryService.extractPublicId(url)
      if (publicId) {
        return cloudinaryService.getOptimizedImageUrl(publicId, width, height, quality)
      }
    }
    
    // For non-Cloudinary URLs, return as is
    return url
  }

  return { getOptimizedUrl }
}
