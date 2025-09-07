-- Portfolio Database Schema for Supabase
-- Run this script in your Supabase SQL editor

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    avatar_url TEXT,
    resume_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create social_links table
CREATE TABLE IF NOT EXISTS social_links (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    platform TEXT NOT NULL,
    url TEXT NOT NULL,
    icon TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create about_sections table
CREATE TABLE IF NOT EXISTS about_sections (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT,
    content TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    long_description TEXT,
    image_url TEXT NOT NULL,
    tech_stack TEXT[] DEFAULT '{}',
    category TEXT NOT NULL,
    status TEXT DEFAULT 'Live',
    year TEXT NOT NULL,
    github_url TEXT,
    live_url TEXT,
    featured BOOLEAN DEFAULT FALSE,
    stats JSONB DEFAULT '{"views": "0", "stars": "0", "users": "0"}',
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create stats table
CREATE TABLE IF NOT EXISTS stats (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    label TEXT NOT NULL,
    value INTEGER NOT NULL,
    suffix TEXT DEFAULT '',
    icon TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_social_links_order ON social_links(order_index);
CREATE INDEX IF NOT EXISTS idx_about_sections_order ON about_sections(order_index);
CREATE INDEX IF NOT EXISTS idx_projects_order ON projects(order_index);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_stats_order ON stats(order_index);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE stats ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
    FOR SELECT USING (true);

CREATE POLICY "Public social_links are viewable by everyone" ON social_links
    FOR SELECT USING (true);

CREATE POLICY "Public about_sections are viewable by everyone" ON about_sections
    FOR SELECT USING (true);

CREATE POLICY "Public projects are viewable by everyone" ON projects
    FOR SELECT USING (true);

CREATE POLICY "Public stats are viewable by everyone" ON stats
    FOR SELECT USING (true);

-- Create policies for admin access (replace 'admin@example.com' with your admin email)
CREATE POLICY "Admin can manage profiles" ON profiles
    FOR ALL USING (auth.jwt() ->> 'email' = 'admin@example.com');

CREATE POLICY "Admin can manage social_links" ON social_links
    FOR ALL USING (auth.jwt() ->> 'email' = 'admin@example.com');

CREATE POLICY "Admin can manage about_sections" ON about_sections
    FOR ALL USING (auth.jwt() ->> 'email' = 'admin@example.com');

CREATE POLICY "Admin can manage projects" ON projects
    FOR ALL USING (auth.jwt() ->> 'email' = 'admin@example.com');

CREATE POLICY "Admin can manage stats" ON stats
    FOR ALL USING (auth.jwt() ->> 'email' = 'admin@example.com');

-- Additional policies for authenticated users (fallback)
CREATE POLICY "Authenticated users can manage profiles" ON profiles
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage social_links" ON social_links
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage about_sections" ON about_sections
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage projects" ON projects
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage stats" ON stats
    FOR ALL USING (auth.role() = 'authenticated');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_social_links_updated_at BEFORE UPDATE ON social_links
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_about_sections_updated_at BEFORE UPDATE ON about_sections
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stats_updated_at BEFORE UPDATE ON stats
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO profiles (name, title, description, avatar_url, resume_url) VALUES
('Sahil Gautam', 'Full-Stack Developer', 'Passionate about creating innovative web solutions and competitive programming. I build scalable applications with modern technologies and love solving complex problems.', 'https://res.cloudinary.com/dqeyxipob/image/upload/v1757168940/image_tlflih.jpg', 'https://drive.google.com/file/d/1-I3zY6O7ZqvsyQpCA0QTHOzlaFodQoRX/view?usp=sharing')
ON CONFLICT DO NOTHING;

INSERT INTO social_links (platform, url, icon, order_index) VALUES
('GitHub', 'https://github.com/Unseencoderz', 'Github', 0),
('LinkedIn', 'https://linkedin.com/in/sahil-gautam', 'Linkedin', 1),
('Email', 'mailto:sahilgautam0097@gmail.com', 'Mail', 2)
ON CONFLICT DO NOTHING;

INSERT INTO about_sections (title, content, order_index) VALUES
('About Me', 'I''m a passionate full-stack developer with a keen eye for design and a love for creating digital experiences that make a difference. My journey in tech started over 1 year ago, and I''ve been constantly learning and evolving ever since.', 0),
('My Skills', 'I specialize in modern web technologies like React, TypeScript, and Node.js, but I''m always excited to explore new tools and frameworks. When I''m not coding, you''ll find me experimenting with 3D graphics, contributing to open-source projects, or mentoring aspiring developers.', 1),
('My Goal', 'My goal is to bridge the gap between beautiful design and functional code, creating products that not only look amazing but also provide exceptional user experiences.', 2)
ON CONFLICT DO NOTHING;

INSERT INTO projects (title, description, long_description, image_url, tech_stack, category, status, year, github_url, live_url, featured, stats, order_index) VALUES
('ChargeEase - EV Charging Platform', 'Comprehensive web platform to locate and manage EV charging stations with real-time slot booking and availability status.', 'ChargeEase revolutionizes electric vehicle charging infrastructure by providing a seamless platform for locating, booking, and managing EV charging stations. Built with the MERN stack, it features real-time availability tracking, secure payment integration, and user-friendly interface for both station owners and EV drivers.', 'https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800&h=500&fit=crop', ARRAY['MERN Stack', 'WebSockets', 'Tailwind CSS', 'Firebase'], 'Full-Stack', 'Live', '2024', 'https://github.com/Unseencoderz/chargeease', 'https://chargease.netlify.app/', true, '{"views": "8.5K", "stars": "67", "users": "1.2K"}', 0),
('Realtime Multiplayer Game', '4-in-a-row online game with real-time multiplayer functionality and integrated chat system for seamless gaming experience.', 'An engaging multiplayer gaming platform featuring the classic 4-in-a-row game with real-time synchronization. Players can compete online with integrated chat functionality, making gaming social and interactive. Built with modern web technologies for smooth, lag-free gameplay.', 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop', ARRAY['React', 'Node.js', 'Socket.io', 'MongoDB'], 'Full-Stack', 'Live', '2024', 'https://github.com/Unseencoderz/Gaming-website', 'https://keen-hummingbird-2290d8.netlify.app/', true, '{"views": "6.3K", "stars": "45", "users": "890"}', 1),
('Portfolio Website', 'Modern portfolio website with 3D animations, glassmorphism effects, and interactive features to showcase development skills.', 'A stunning portfolio website built with React, TypeScript, and Framer Motion. Features include 3D animations, glassmorphism UI, dark/light mode, interactive skill maps, and responsive design. Showcases modern web development techniques and best practices.', 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop', ARRAY['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'], 'Full-Stack', 'Live', '2024', 'https://github.com/Unseencoderz/glitch-dream-portal', 'https://sahil-gautam-portfolio.netlify.app/', true, '{"views": "3.2K", "stars": "28", "users": "540"}', 2),
('Task Management App', 'Collaborative task management platform with real-time updates, team collaboration, and progress tracking features.', 'A comprehensive task management solution designed for teams and individuals. Features include real-time collaboration, task assignment, progress tracking, deadline management, and team communication tools. Built with modern web technologies for seamless user experience.', 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop', ARRAY['React', 'Node.js', 'Socket.io', 'MongoDB'], 'Full-Stack', 'Live', '2024', 'https://github.com/Unseencoderz/task-manager', 'https://task-manager-app.netlify.app/', true, '{"views": "3.8K", "stars": "29", "users": "520"}', 3)
ON CONFLICT DO NOTHING;

INSERT INTO stats (label, value, suffix, icon, order_index) VALUES
('Projects Completed', 8, '+', 'Code', 0),
('Happy Clients', 15, '+', 'Users', 1),
('Design Awards', 3, '', 'Palette', 2),
('Years Experience', 1, '+', 'Rocket', 3)
ON CONFLICT DO NOTHING;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
