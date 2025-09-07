import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Upload, User, FileText, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useProfile, useProfileMutation } from '@/hooks/use-portfolio-data';
import { useToast } from '@/hooks/use-toast';
import { cloudinaryService } from '@/lib/cloudinary';
import AvatarCropperModal from '@/components/admin/AvatarCropperModal';

export const ProfileManager = () => {
  const { data: profile, isLoading } = useProfile();
  const { updateProfile } = useProfileMutation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    title: profile?.title || '',
    description: profile?.description || '',
    avatar_url: profile?.avatar_url || '',
    resume_url: profile?.resume_url || '',
  });
  
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);

  React.useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        title: profile.title || '',
        description: profile.description || '',
        avatar_url: profile.avatar_url || '',
        resume_url: profile.resume_url || '',
      });
    }
  }, [profile]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Open cropper modal first
    setPendingImageFile(file);
  };

  const handleCropConfirm = async (blob: Blob) => {
    setIsUploading(true);
    try {
      const croppedFile = new File([blob], `avatar-${Date.now()}.png`, { type: 'image/png' });
      const result = await cloudinaryService.uploadImage(croppedFile, {
        folder: 'portfolio/avatar',
        transformation: ''
      });
      if (result) {
        setFormData(prev => ({ ...prev, avatar_url: result.secure_url }));
        toast({
          title: 'Image Updated',
          description: 'Avatar updated successfully',
        });
      }
    } catch (error) {
      toast({
        title: 'Upload Failed',
        description: 'Failed to upload cropped image',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
      setPendingImageFile(null);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const result = await updateProfile(formData);
      if (result) {
        toast({
          title: "Profile Updated",
          description: "Your profile has been updated successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-muted/50 rounded animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 bg-muted/50 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Profile Management</h2>
        <p className="text-muted-foreground">
          Update your personal information and profile details
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Avatar Section */}
        <div className="lg:col-span-1">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="w-5 h-5" />
              Profile Picture
            </h3>
            
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-border/20 mx-auto">
                <img
                  src={formData.avatar_url || '/placeholder-avatar.jpg'}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="mt-4 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="avatar-upload"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById('avatar-upload')?.click()}
                  disabled={isUploading}
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  {isUploading ? 'Uploading...' : 'Upload Avatar'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="lg:col-span-2">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Full Name
                </label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Your full name"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Professional Title
                </label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Full-Stack Developer"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Bio Description
              </label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Tell visitors about yourself..."
                rows={4}
                className="resize-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="resume_url" className="text-sm font-medium flex items-center gap-2">
                <Link className="w-4 h-4" />
                Resume URL
              </label>
              <Input
                id="resume_url"
                value={formData.resume_url}
                onChange={(e) => handleInputChange('resume_url', e.target.value)}
                placeholder="https://example.com/resume.pdf"
                type="url"
              />
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {pendingImageFile && (
        <AvatarCropperModal
          imageFile={pendingImageFile}
          onCancel={() => setPendingImageFile(null)}
          onConfirm={handleCropConfirm}
        />
      )}
    </div>
  );
};
