import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Save, X, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSocialLinks, useSocialLinksMutation } from '@/hooks/use-portfolio-data';
import { useToast } from '@/hooks/use-toast';

export const SocialLinksManager = () => {
  const { data: socialLinks, isLoading } = useSocialLinks();
  const { createLink, updateLink, deleteLink } = useSocialLinksMutation();
  const { toast } = useToast();
  
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    platform: '',
    url: '',
    icon: '',
    order_index: 0,
  });

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({ platform: '', url: '', icon: '', order_index: socialLinks?.length || 0 });
  };

  const handleEdit = (link: any) => {
    setEditingId(link.id);
    setFormData({
      platform: link.platform,
      url: link.url,
      icon: link.icon,
      order_index: link.order_index,
    });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ platform: '', url: '', icon: '', order_index: 0 });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await updateLink(editingId, formData);
        toast({
          title: "Link Updated",
          description: "Social link updated successfully",
        });
      } else {
        await createLink(formData);
        toast({
          title: "Link Added",
          description: "Social link added successfully",
        });
      }
      handleCancel();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save social link",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this social link?')) {
      try {
        await deleteLink(id);
        toast({
          title: "Link Deleted",
          description: "Social link deleted successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete social link",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-muted/50 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Social Links</h2>
          <p className="text-muted-foreground">
            Manage your social media and contact links
          </p>
        </div>
        <Button onClick={handleAdd} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Link
        </Button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-muted/30 rounded-lg p-6 border border-border/20"
        >
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Link' : 'Add New Link'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Platform</label>
              <Input
                value={formData.platform}
                onChange={(e) => setFormData(prev => ({ ...prev, platform: e.target.value }))}
                placeholder="e.g., GitHub, LinkedIn, Email"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">URL</label>
              <Input
                value={formData.url}
                onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                placeholder="https://example.com"
                type="url"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Icon Name</label>
              <Input
                value={formData.icon}
                onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
                placeholder="e.g., Github, Linkedin, Mail"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Order</label>
              <Input
                value={formData.order_index}
                onChange={(e) => setFormData(prev => ({ ...prev, order_index: parseInt(e.target.value) || 0 }))}
                type="number"
                placeholder="0"
              />
            </div>
          </div>
          
          <div className="flex gap-2 mt-4">
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save
            </Button>
            <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
              <X className="w-4 h-4" />
              Cancel
            </Button>
          </div>
        </motion.div>
      )}

      {/* Links List */}
      <div className="space-y-3">
        {socialLinks?.map((link) => (
          <motion.div
            key={link.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/50 rounded-lg p-4 border border-border/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Link className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">{link.platform}</h4>
                <p className="text-sm text-muted-foreground">{link.url}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleEdit(link)}
                className="flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDelete(link.id)}
                className="flex items-center gap-2 text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
          </motion.div>
        ))}
        
        {socialLinks?.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Link className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No social links added yet</p>
            <p className="text-sm">Click "Add Link" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};
