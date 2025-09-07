import React, { useState } from 'react'
import { cloudinaryService } from '@/lib/cloudinary'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

interface ImageUploadExampleProps {
  folder?: string
  onUploadSuccess?: (url: string, publicId: string) => void
}

export const ImageUploadExample: React.FC<ImageUploadExampleProps> = ({
  folder = 'uploads',
  onUploadSuccess
}) => {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadedUrl, setUploadedUrl] = useState<string>('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // Validate file type
      if (!selectedFile.type.startsWith('image/')) {
        toast.error('Please select an image file')
        return
      }
      
      // Validate file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB')
        return
      }
      
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file first')
      return
    }

    setUploading(true)
    
    try {
      const result = await cloudinaryService.uploadImage(file, {
        folder,
        transformation: 'q_auto,f_auto'
      })

      if (result) {
        setUploadedUrl(result.secure_url)
        toast.success('Image uploaded successfully!')
        onUploadSuccess?.(result.secure_url, result.public_id)
      } else {
        toast.error('Upload failed. Please try again.')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error('Upload failed. Please check your connection and try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-4 p-4 border rounded-lg">
      <h3 className="text-lg font-semibold">Secure Image Upload</h3>
      
      <div className="space-y-2">
        <Input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
        />
        
        {file && (
          <p className="text-sm text-gray-600">
            Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        )}
      </div>

      <Button 
        onClick={handleUpload} 
        disabled={!file || uploading}
        className="w-full"
      >
        {uploading ? 'Uploading...' : 'Upload Image'}
      </Button>

      {uploadedUrl && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Uploaded Image:</p>
          <img 
            src={uploadedUrl} 
            alt="Uploaded" 
            className="max-w-full h-48 object-cover rounded"
          />
          <p className="text-xs text-gray-500 break-all">
            URL: {uploadedUrl}
          </p>
        </div>
      )}
    </div>
  )
}
