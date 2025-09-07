import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Save, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAboutSections, useAboutSectionsMutation } from '@/hooks/use-portfolio-data';
import { useToast } from '@/hooks/use-toast';

export const AboutSectionsManager = () => {
  const { data: aboutSections, isLoading } = useAboutSections();
  const { createSection, updateSection, deleteSection } = useAboutSectionsMutation();
  const { toast } = useToast();
  
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    order: 0,
  });

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({ title: '', content: '', order: aboutSections?.length || 0 });
  };

  const handleEdit = (section: any) => {
    setEditingId(section.id);
    setFormData({
      title: section.title,
      content: section.content,
      order: section.order,
    });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ title: '', content: '', order: 0 });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await updateSection(editingId, formData);
        toast({
          title: "Section Updated",
          description: "About section updated successfully",
        });
      } else {
        await createSection(formData);
        toast({
          title: "Section Added",
          description: "About section added successfully",
        });
      }
      handleCancel();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save about section",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this about section?')) {
      try {
        await deleteSection(id);
        toast({
          title: "Section Deleted",
          description: "About section deleted successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete about section",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-muted/50 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">About Sections</h2>
          <p className="text-muted-foreground">
            Manage the content for your about section
          </p>
        </div>
        <Button onClick={handleAdd} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Section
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
            {editingId ? 'Edit Section' : 'Add New Section'}
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Section title (optional)"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Order</label>
                <Input
                  value={formData.order}
                  onChange={(e) => setFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 0 }))}
                  type="number"
                  placeholder="0"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Content</label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Write your about content here..."
                rows={6}
                className="resize-none"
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

      {/* Sections List */}
      <div className="space-y-4">
        {aboutSections?.map((section) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/50 rounded-lg p-6 border border-border/20"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">{section.title || 'Untitled Section'}</h4>
                  <p className="text-sm text-muted-foreground">Order: {section.order}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(section)}
                  className="flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(section.id)}
                  className="flex items-center gap-2 text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
            
            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </div>
          </motion.div>
        ))}
        
        {aboutSections?.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No about sections added yet</p>
            <p className="text-sm">Click "Add Section" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};
