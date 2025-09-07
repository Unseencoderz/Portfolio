# Portfolio Monorepo

A full-stack portfolio application with dynamic content management using React, TypeScript, Supabase, and Express.js.

## 🏗️ Project Structure

```
portfolio-monorepo/
├── frontend/                 # React + TypeScript frontend
│   ├── src/                 # Source code
│   ├── public/              # Static assets
│   ├── package.json         # Frontend dependencies
│   └── ...
├── backend/                 # Express.js backend
│   ├── server.js           # Main server file
│   ├── supabase-schema.sql # Database schema
│   ├── test-setup.js       # Setup verification
│   ├── package.json        # Backend dependencies
│   └── ...
├── package.json            # Root package.json (monorepo)
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account
- Cloudinary account (optional)

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd portfolio-monorepo
   npm run install:all
   ```

2. **Set up environment variables:**
   
   **Frontend** (`frontend/.env.local`):
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   VITE_CLOUDINARY_UPLOAD_PRESET=your_cloudinary_upload_preset
   VITE_ADMIN_EMAIL=admin@example.com
   ```

   **Backend** (`backend/.env`):
   ```env
   PORT=5000
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ADMIN_EMAIL=admin@example.com
   ```

3. **Set up Supabase database:**
   ```bash
   npm run test:setup
   ```
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Copy and paste the contents of `backend/supabase-schema.sql`
   - Run the script

4. **Start development servers:**
   ```bash
   npm run dev
   ```

## 📁 Directory Structure

### Frontend (`/frontend`)
- **React + TypeScript** application
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Supabase** for data fetching
- **React Query** for state management
- **Admin Panel** for content management

### Backend (`/backend`)
- **Express.js** server
- **Supabase** integration
- **Contact form** handling
- **Database schema** and setup scripts
- **Environment configuration**

## 🛠️ Available Scripts

### Root Level (Monorepo)
```bash
npm run dev              # Start both frontend and backend
npm run dev:frontend     # Start only frontend
npm run dev:backend      # Start only backend
npm run build            # Build both frontend and backend
npm run build:frontend   # Build only frontend
npm run build:backend    # Build only backend
npm run start            # Start production backend
npm run install:all      # Install all dependencies
npm run test:setup       # Test Supabase connection
npm run lint             # Lint frontend code
```

### Frontend Scripts
```bash
cd frontend
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Lint code
npm run type-check       # TypeScript type checking
```

### Backend Scripts
```bash
cd backend
npm run dev              # Start with nodemon
npm start                # Start production server
npm run test:setup       # Test database connection
```

## 🎯 Features

### Frontend Features
- ✅ **Dynamic Content**: All data fetched from Supabase
- ✅ **Admin Panel**: Secure content management interface
- ✅ **Responsive Design**: Works on all devices
- ✅ **Image Management**: Cloudinary integration
- ✅ **Authentication**: Secure admin login
- ✅ **Real-time Updates**: Changes reflect instantly

### Backend Features
- ✅ **API Endpoints**: RESTful API for contact forms
- ✅ **Database Integration**: Supabase connection
- ✅ **Security**: Rate limiting, CORS, Helmet
- ✅ **Email Service**: Contact form notifications
- ✅ **Environment Config**: Flexible configuration

## 🔐 Security

- **Row Level Security (RLS)** in Supabase
- **JWT Authentication** for admin access
- **Environment Variables** for sensitive data
- **Rate Limiting** on API endpoints
- **CORS** configuration
- **Input Validation** and sanitization

## 📊 Database Schema

The application uses 5 main tables:
- `profiles` - Personal information
- `social_links` - Social media links
- `about_sections` - About page content
- `projects` - Portfolio projects
- `stats` - Statistics and achievements

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect your repository
2. Set build command: `npm run build:frontend`
3. Set output directory: `frontend/dist`
4. Add environment variables

### Backend (Railway/Heroku)
1. Connect your repository
2. Set build command: `npm run build:backend`
3. Set start command: `npm start`
4. Add environment variables

## 🛠️ Development

### Adding New Features

1. **Frontend Changes:**
   - Add components in `frontend/src/components/`
   - Update types in `frontend/src/lib/supabase.ts`
   - Add API calls in `frontend/src/lib/api.ts`

2. **Backend Changes:**
   - Add routes in `backend/server.js`
   - Update database schema in `backend/supabase-schema.sql`
   - Add environment variables as needed

### Database Changes

1. Update `backend/supabase-schema.sql`
2. Run the updated script in Supabase
3. Update TypeScript types in `frontend/src/lib/supabase.ts`
4. Update API functions if needed

## 📝 Environment Variables

### Frontend (.env.local)
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_cloudinary_upload_preset
VITE_ADMIN_EMAIL=admin@example.com
VITE_API_URL=http://localhost:5000
```

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
ADMIN_EMAIL=admin@example.com
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@gmail.com
EMAIL_TO=admin@example.com
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
JWT_SECRET=your_jwt_secret_key
CORS_ORIGIN=http://localhost:5173
```

## 🐛 Troubleshooting

### Common Issues

1. **Environment Variables Not Loading**
   - Ensure files are named correctly (`.env.local` for frontend, `.env` for backend)
   - Restart development servers
   - Check variable names start with `VITE_` for frontend

2. **Database Connection Issues**
   - Verify Supabase URL and keys
   - Check RLS policies
   - Ensure tables exist

3. **Build Issues**
   - Clear node_modules and reinstall: `npm run install:all`
   - Check TypeScript errors: `npm run type-check`
   - Verify all dependencies are installed

## 📄 License

MIT License - see LICENSE file for details.

## 👨‍💻 Author

**Sahil Gautam**
- Portfolio: [sahil-gautam-portfolio.netlify.app](https://sahil-gautam-portfolio.netlify.app)
- GitHub: [@Unseencoderz](https://github.com/Unseencoderz)
- LinkedIn: [Sahil Gautam](https://linkedin.com/in/sahil-gautam)

---

**Need Help?** Check the troubleshooting section or create an issue in the repository.