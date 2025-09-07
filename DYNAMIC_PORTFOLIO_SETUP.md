# Dynamic Portfolio Setup Guide

This guide will help you transform your static portfolio into a fully dynamic system using Supabase for authentication and database storage.

## 🚀 Features

- **Dynamic Content**: All portfolio data is fetched from Supabase database
- **Admin Panel**: Secure admin interface for managing content
- **Image Management**: Cloudinary integration for project images
- **Authentication**: Single admin user with secure login
- **Real-time Updates**: Changes reflect instantly on the public site
- **Responsive Design**: Works perfectly on desktop and mobile

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account
- Cloudinary account (optional, for image management)

## 🛠️ Setup Instructions

### 1. Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note down your project URL and anon key

2. **Set up Database Schema**
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Copy and paste the contents of `supabase-schema.sql`
   - Run the script to create all tables and sample data

3. **Configure Authentication**
   - Go to Authentication > Settings
   - Enable email authentication
   - Create an admin user with your email address
   - Update the admin email in the SQL script if needed

### 2. Environment Variables

Create a `.env.local` file in the project root:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Cloudinary Configuration (Optional)
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_cloudinary_upload_preset

# Admin Configuration
VITE_ADMIN_EMAIL=admin@example.com
```

### 3. Cloudinary Setup (Optional)

1. **Create Cloudinary Account**
   - Go to [cloudinary.com](https://cloudinary.com)
   - Create a free account
   - Note down your cloud name

2. **Create Upload Preset**
   - Go to Settings > Upload
   - Create a new unsigned upload preset
   - Set the folder to `portfolio`
   - Enable "Use filename" for better organization

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Development Server

```bash
npm run dev
```

## 🎯 Usage

### Public Site
- Visit `http://localhost:5173` to see your portfolio
- All content is now dynamically loaded from Supabase

### Admin Panel
- Visit `http://localhost:5173/admin` to access the admin panel
- Sign in with your admin credentials
- Manage all portfolio content through the intuitive interface

## 📊 Database Schema

### Tables Created

1. **profiles** - Personal information and profile data
2. **social_links** - Social media and contact links
3. **about_sections** - About page content sections
4. **projects** - Portfolio projects with full details
5. **stats** - Statistics and achievements

### Key Features

- **Row Level Security (RLS)** - Public read access, admin write access
- **Automatic Timestamps** - Created/updated timestamps
- **Order Management** - Sortable content with order fields
- **JSON Support** - Flexible stats and metadata storage

## 🔐 Security

- **Authentication**: Only admin users can modify content
- **RLS Policies**: Database-level security policies
- **Environment Variables**: Sensitive data stored securely
- **Input Validation**: Form validation and sanitization

## 🎨 Admin Panel Features

### Profile Management
- Update personal information
- Upload and manage avatar image
- Set resume URL

### Social Links
- Add/edit/delete social media links
- Custom icons and ordering
- URL validation

### About Sections
- Manage about page content
- Multiple sections with ordering
- Rich text support

### Projects
- Full project management
- Image upload via Cloudinary
- Tech stack management
- Featured project selection
- Statistics tracking

### Statistics
- Manage portfolio statistics
- Custom icons and formatting
- Achievement tracking

## 🚀 Deployment

### Vercel/Netlify
1. Connect your repository
2. Add environment variables
3. Deploy

### Environment Variables for Production
```env
VITE_SUPABASE_URL=your_production_supabase_url
VITE_SUPABASE_ANON_KEY=your_production_anon_key
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
VITE_ADMIN_EMAIL=your_admin_email
```

## 🔧 Customization

### Adding New Fields
1. Update the database schema
2. Update TypeScript types in `src/lib/supabase.ts`
3. Update API functions in `src/lib/api.ts`
4. Update admin components

### Styling
- Uses Tailwind CSS for styling
- Custom CSS classes in `src/index.css`
- Responsive design patterns

### Adding New Admin Sections
1. Create new component in `src/components/admin/`
2. Add to `AdminDashboard.tsx`
3. Create corresponding API functions
4. Update types and hooks

## 🐛 Troubleshooting

### Common Issues

1. **Environment Variables Not Loading**
   - Ensure `.env.local` is in the project root
   - Restart the development server
   - Check variable names start with `VITE_`

2. **Database Connection Issues**
   - Verify Supabase URL and key
   - Check RLS policies
   - Ensure tables exist

3. **Image Upload Issues**
   - Verify Cloudinary configuration
   - Check upload preset settings
   - Ensure CORS is configured

4. **Authentication Issues**
   - Verify admin email matches database
   - Check Supabase auth settings
   - Ensure user exists in auth.users

### Getting Help

- Check Supabase documentation
- Review Cloudinary setup guide
- Check browser console for errors
- Verify network requests in dev tools

## 📝 Sample Data

The setup script includes sample data for:
- Profile information
- Social links (GitHub, LinkedIn, Email)
- About sections
- Featured projects
- Statistics

You can modify or replace this data through the admin panel.

## 🔄 Updates and Maintenance

### Regular Tasks
- Monitor Supabase usage
- Update dependencies
- Backup database
- Review security policies

### Scaling
- Upgrade Supabase plan as needed
- Implement caching strategies
- Optimize image delivery
- Monitor performance

## 📄 License

This project is open source and available under the MIT License.

---

**Need Help?** Check the troubleshooting section or create an issue in the repository.
