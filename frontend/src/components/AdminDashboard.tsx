import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  User, 
  Link, 
  FileText, 
  FolderOpen, 
  BarChart3, 
  LogOut,
  Home,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { ProfileManager } from '@/components/admin/ProfileManager';
import { SocialLinksManager } from '@/components/admin/SocialLinksManager';
import { AboutSectionsManager } from '@/components/admin/AboutSectionsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { StatsManager } from '@/components/admin/StatsManager';

type AdminTab = 'profile' | 'social-links' | 'about' | 'projects' | 'stats';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const { signOut } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed Out",
        description: "You have been successfully signed out",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    }
  };

  const tabs = [
    { id: 'profile' as AdminTab, label: 'Profile', icon: User },
    { id: 'social-links' as AdminTab, label: 'Social Links', icon: Link },
    { id: 'about' as AdminTab, label: 'About', icon: FileText },
    { id: 'projects' as AdminTab, label: 'Projects', icon: FolderOpen },
    { id: 'stats' as AdminTab, label: 'Stats', icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileManager />;
      case 'social-links':
        return <SocialLinksManager />;
      case 'about':
        return <AboutSectionsManager />;
      case 'projects':
        return <ProjectsManager />;
      case 'stats':
        return <StatsManager />;
      default:
        return <ProfileManager />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"
              >
                <Settings className="w-5 h-5 text-primary" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Manage your portfolio content</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open('/', '_blank')}
                className="flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                View Site
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/20 p-6 sticky top-24"
            >
              <h2 className="text-lg font-semibold mb-4">Navigation</h2>
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground shadow-lg'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/20 p-8"
            >
              {renderContent()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
