import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Save, X, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStats, useStatsMutation } from '@/hooks/use-portfolio-data';
import { useToast } from '@/hooks/use-toast';

export const StatsManager = () => {
  const { data: stats, isLoading } = useStats();
  const { createStat, updateStat, deleteStat } = useStatsMutation();
  const { toast } = useToast();
  
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    label: '',
    value: 0,
    suffix: '',
    icon: '',
    order: 0,
  });

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({ 
      label: '', 
      value: 0, 
      suffix: '', 
      icon: '', 
      order: stats?.length || 0 
    });
  };

  const handleEdit = (stat: any) => {
    setEditingId(stat.id);
    setFormData({
      label: stat.label,
      value: stat.value,
      suffix: stat.suffix,
      icon: stat.icon,
      order: stat.order,
    });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ label: '', value: 0, suffix: '', icon: '', order: 0 });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await updateStat(editingId, formData);
        toast({
          title: "Stat Updated",
          description: "Stat updated successfully",
        });
      } else {
        await createStat(formData);
        toast({
          title: "Stat Added",
          description: "Stat added successfully",
        });
      }
      handleCancel();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save stat",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this stat?')) {
      try {
        await deleteStat(id);
        toast({
          title: "Stat Deleted",
          description: "Stat deleted successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete stat",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 bg-muted/50 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Statistics</h2>
          <p className="text-muted-foreground">
            Manage your portfolio statistics and achievements
          </p>
        </div>
        <Button onClick={handleAdd} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Stat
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
            {editingId ? 'Edit Stat' : 'Add New Stat'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Label</label>
              <Input
                value={formData.label}
                onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
                placeholder="e.g., Projects Completed"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Value</label>
              <Input
                value={formData.value}
                onChange={(e) => setFormData(prev => ({ ...prev, value: parseInt(e.target.value) || 0 }))}
                type="number"
                placeholder="8"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Suffix</label>
              <Input
                value={formData.suffix}
                onChange={(e) => setFormData(prev => ({ ...prev, suffix: e.target.value }))}
                placeholder="e.g., +, %, K"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Icon</label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="">Select Icon</option>
                <option value="Code">Code</option>
                <option value="Users">Users</option>
                <option value="Palette">Palette</option>
                <option value="Rocket">Rocket</option>
                <option value="Award">Award</option>
                <option value="Star">Star</option>
                <option value="Heart">Heart</option>
                <option value="Target">Target</option>
              </select>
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

      {/* Stats List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats?.map((stat) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/50 rounded-lg p-6 border border-border/20"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">{stat.label}</h4>
                  <p className="text-sm text-muted-foreground">Order: {stat.order}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(stat)}
                  className="flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(stat.id)}
                  className="flex items-center gap-2 text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-sm text-muted-foreground">
                Icon: {stat.icon || 'None'}
              </div>
            </div>
          </motion.div>
        ))}
        
        {stats?.length === 0 && (
          <div className="col-span-full text-center py-8 text-muted-foreground">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No statistics added yet</p>
            <p className="text-sm">Click "Add Stat" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};
