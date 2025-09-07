// Simple test script to verify Supabase connection
// Run with: node test-setup.js

const { createClient } = require('@supabase/supabase-js');

// Test configuration
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'your_supabase_url';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'your_supabase_anon_key';

if (supabaseUrl === 'your_supabase_url' || supabaseKey === 'your_supabase_anon_key') {
  console.log('❌ Please set your Supabase environment variables');
  console.log('Create a .env.local file with:');
  console.log('VITE_SUPABASE_URL=your_supabase_project_url');
  console.log('VITE_SUPABASE_ANON_KEY=your_supabase_anon_key');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  console.log('🔍 Testing Supabase connection...');
  
  try {
    // Test profiles table
    const { data: profiles, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .limit(1);
    
    if (profileError) {
      console.log('❌ Profiles table error:', profileError.message);
      return false;
    }
    
    console.log('✅ Profiles table accessible');
    
    // Test social_links table
    const { data: socialLinks, error: socialError } = await supabase
      .from('social_links')
      .select('*')
      .limit(1);
    
    if (socialError) {
      console.log('❌ Social links table error:', socialError.message);
      return false;
    }
    
    console.log('✅ Social links table accessible');
    
    // Test projects table
    const { data: projects, error: projectError } = await supabase
      .from('projects')
      .select('*')
      .limit(1);
    
    if (projectError) {
      console.log('❌ Projects table error:', projectError.message);
      return false;
    }
    
    console.log('✅ Projects table accessible');
    
    // Test about_sections table
    const { data: aboutSections, error: aboutError } = await supabase
      .from('about_sections')
      .select('*')
      .limit(1);
    
    if (aboutError) {
      console.log('❌ About sections table error:', aboutError.message);
      return false;
    }
    
    console.log('✅ About sections table accessible');
    
    // Test stats table
    const { data: stats, error: statsError } = await supabase
      .from('stats')
      .select('*')
      .limit(1);
    
    if (statsError) {
      console.log('❌ Stats table error:', statsError.message);
      return false;
    }
    
    console.log('✅ Stats table accessible');
    
    console.log('\n🎉 All tests passed! Your Supabase setup is working correctly.');
    console.log('\nNext steps:');
    console.log('1. Run: npm run dev');
    console.log('2. Visit: http://localhost:5173');
    console.log('3. Admin panel: http://localhost:5173/admin');
    
    return true;
    
  } catch (error) {
    console.log('❌ Connection test failed:', error.message);
    return false;
  }
}

testConnection();
