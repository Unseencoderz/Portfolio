# 🔐 Cloudinary Signed Upload Setup

This guide explains how to set up secure, production-ready image uploads using Cloudinary signed uploads with Supabase Edge Functions.

## 🚀 **Quick Setup**

### **1. Deploy Supabase Edge Function**

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Deploy the Edge Function
supabase functions deploy cloudinary-sign
```

### **2. Set Environment Variables in Supabase**

Go to your Supabase Dashboard → Settings → Edge Functions → Environment Variables:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### **3. Update Frontend Environment**

In your `frontend/.env.local`:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

## 🔧 **How It Works**

### **Security Flow:**
1. **Frontend** requests signed upload parameters from Supabase Edge Function
2. **Edge Function** verifies user authentication and generates Cloudinary signature
3. **Frontend** uploads directly to Cloudinary using the signature
4. **No API secrets** are ever exposed to the frontend

### **Key Benefits:**
- ✅ **Secure**: API secret never leaves the server
- ✅ **Authenticated**: Only logged-in users can upload
- ✅ **Flexible**: Support for folders and transformations
- ✅ **Production-ready**: Proper error handling and logging

## 📝 **Usage Examples**

### **Basic Upload:**
```typescript
import { cloudinaryService } from '@/lib/cloudinary'

const handleUpload = async (file: File) => {
  const result = await cloudinaryService.uploadImage(file, {
    folder: 'profiles'
  })
  
  if (result) {
    console.log('Uploaded:', result.secure_url)
  }
}
```

### **With Transformations:**
```typescript
const result = await cloudinaryService.uploadImage(file, {
  folder: 'projects',
  transformation: 'q_auto,f_auto,w_800,h_600,c_fill'
})
```

### **Using the Example Component:**
```tsx
import { ImageUploadExample } from '@/components/ImageUploadExample'

<ImageUploadExample 
  folder="profiles"
  onUploadSuccess={(url, publicId) => {
    // Handle successful upload
    console.log('New image:', url)
  }}
/>
```

## 🛠 **File Structure**

```
backend/
├── supabase/
│   └── functions/
│       └── cloudinary-sign/
│           ├── index.ts          # Edge Function
│           ├── deno.json         # Dependencies
│           └── env.example       # Environment template

frontend/
├── src/
│   ├── lib/
│   │   └── cloudinary.ts        # Updated service
│   └── components/
│       └── ImageUploadExample.tsx # Usage example
```

## 🔍 **Error Handling**

The implementation includes comprehensive error handling:

- **Authentication errors**: User must be logged in
- **File validation**: Type and size checks
- **Network errors**: Proper error messages
- **Cloudinary errors**: Detailed error logging

## 🚨 **Security Notes**

1. **Never expose API secrets** in frontend code
2. **Always validate file types** and sizes
3. **Use authentication** for upload endpoints
4. **Monitor upload logs** for suspicious activity
5. **Set up Cloudinary security** (allowed domains, etc.)

## 🧪 **Testing**

1. **Test with different file types** (jpg, png, gif, webp)
2. **Test file size limits** (try large files)
3. **Test authentication** (try without login)
4. **Test folder organization** (different folders)
5. **Test error scenarios** (network issues, invalid files)

## 📊 **Monitoring**

Check these logs for debugging:
- **Supabase Edge Function logs**: Dashboard → Edge Functions → cloudinary-sign
- **Browser console**: Frontend error messages
- **Cloudinary dashboard**: Upload statistics and errors

## 🔄 **Migration from Upload Presets**

If you're migrating from upload presets:

1. **Remove** `VITE_CLOUDINARY_UPLOAD_PRESET` from environment
2. **Deploy** the new Edge Function
3. **Update** your upload code to use the new service
4. **Test** thoroughly before going live

## 🆘 **Troubleshooting**

### **Common Issues:**

**"Authorization header required"**
- User is not logged in
- Check Supabase authentication

**"Failed to get signature"**
- Check Edge Function environment variables
- Verify Supabase project link

**"Upload failed"**
- Check Cloudinary configuration
- Verify file type and size
- Check network connection

**"Multiple GoTrueClient instances"**
- Ensure single Supabase client import
- Check for duplicate imports

## 🎯 **Production Checklist**

- [ ] Edge Function deployed
- [ ] Environment variables set
- [ ] Authentication working
- [ ] File validation in place
- [ ] Error handling tested
- [ ] Cloudinary security configured
- [ ] Monitoring set up
- [ ] Backup strategy in place

Your secure image upload system is now ready! 🎉
