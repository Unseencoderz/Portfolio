import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  FolderOpen,
  Upload,
  GripVertical,
  Star,
  Globe,
  Github,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Command, CommandInput, CommandList, CommandItem } from "../ui/command";
import { useProjects, useProjectsMutation } from "@/hooks/use-portfolio-data";
import { useToast } from "@/hooks/use-toast";
import { cloudinaryService } from "@/lib/cloudinary";
import { Reorder } from "framer-motion";

// 🔥 Predefined tech stack options for auto-suggestions
const techOptions = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "TailwindCSS",
  "GraphQL",
  "TypeScript",
  "Docker",
  "AWS",
  "Python",
  "Django",
  "Flask",
  "TensorFlow",
];

export const ProjectsManager = () => {
  const { data: projects, isLoading } = useProjects();
  const { createProject, updateProject, deleteProject } = useProjectsMutation();
  const { toast } = useToast();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState<any>(null);
  const [techInput, setTechInput] = useState("");
  const [suggestedTechs, setSuggestedTechs] = useState<string[]>([]);

  const resetForm = () => ({
    title: "",
    description: "",
    long_description: "",
    image_url: "",
    tech_stack: [] as string[],
    category: "",
    status: "Live",
    year: new Date().getFullYear().toString(),
    github_url: "",
    live_url: "",
    featured: false,
    stats: { views: "0", stars: "0", users: "0" },
    order_index: projects?.length || 0,
  });

  const handleAdd = () => {
    setIsAdding(true);
    setFormData(resetForm());
    setTechInput("");
  };

  const handleEdit = (project: any) => {
    setEditingId(project.id);
    setFormData({ ...project });
    setTechInput("");
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData(null);
    setTechInput("");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await cloudinaryService.uploadImage(file, {
        folder: "portfolio/projects",
        transformation: "w_800,h_500,c_fill",
      });

      if (result) {
        setFormData((prev: any) => ({ ...prev, image_url: result.secure_url }));
        toast({
          title: "Image Uploaded",
          description: "Project image uploaded successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload image",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const fetchTechFromGitHub = async (repoUrl: string) => {
    try {
      const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
      if (!match) return;

      const [_, owner, repo] = match;

      const topicsRes = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/topics`,
        { headers: { Accept: "application/vnd.github.mercy-preview+json" } }
      );
      const topicsData = await topicsRes.json();

      const pkgRes = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repo}/main/package.json`
      );
      let deps: string[] = [];
      if (pkgRes.ok) {
        const pkg = await pkgRes.json();
        deps = Object.keys(pkg.dependencies || {}).concat(
          Object.keys(pkg.devDependencies || {})
        );
      }

      const techs = [
        ...(topicsData.names || []),
        ...deps.map((d: string) => d.charAt(0).toUpperCase() + d.slice(1)),
      ];

      setSuggestedTechs([...new Set(techs)]);
    } catch (err) {
      console.error("GitHub fetch failed", err);
    }
  };

  const addTech = () => {
    if (techInput.trim() && !formData.tech_stack.includes(techInput.trim())) {
      setFormData((prev: any) => ({
        ...prev,
        tech_stack: [...prev.tech_stack, techInput.trim()],
      }));
      setTechInput("");
    }
  };

  const removeTech = (tech: string) => {
    setFormData((prev: any) => ({
      ...prev,
      tech_stack: prev.tech_stack.filter((t: string) => t !== tech),
    }));
  };


  
  const handleSave = async () => {
    try {
      if (editingId) {
        await updateProject(editingId, formData);
        toast({ title: "Project Updated", description: "Project updated successfully" });
      } else {
        await createProject(formData);
        toast({ title: "Project Added", description: "Project added successfully" });
      }
      handleCancel();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save project",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (formData?.github_url) {
      fetchTechFromGitHub(formData.github_url);
    }
  }, [formData?.github_url]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteProject(id);
        toast({ title: "Project Deleted", description: "Project deleted successfully" });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete project",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-muted/50 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Projects</h2>
          <p className="text-muted-foreground">Manage your portfolio projects</p>
        </div>
        <Button onClick={handleAdd} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && formData && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-muted/30 rounded-lg p-6 border border-border/20"
        >
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? "Edit Project" : "Add New Project"}
          </h3>

          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                value={formData.title}
                onChange={(e) => setFormData((p: any) => ({ ...p, title: e.target.value }))}
                placeholder="Project title"
              />
              <Input
                value={formData.category}
                onChange={(e) => setFormData((p: any) => ({ ...p, category: e.target.value }))}
                placeholder="e.g., Full-Stack, Mobile, AI/ML"
              />
            </div>

            {/* Descriptions */}
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData((p: any) => ({ ...p, description: e.target.value }))
              }
              placeholder="Brief project description..."
              rows={2}
            />
            <Textarea
              value={formData.long_description}
              onChange={(e) =>
                setFormData((p: any) => ({ ...p, long_description: e.target.value }))
              }
              placeholder="Detailed project description..."
              rows={4}
            />

            {/* Image Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Project Image</label>
              <div className="flex items-center gap-4">
                {formData.image_url && (
                  <div className="w-24 h-16 rounded-lg overflow-hidden border border-border/20">
                    <img
                      src={formData.image_url}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="project-image-upload"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    document.getElementById("project-image-upload")?.click()
                  }
                  disabled={isUploading}
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  {isUploading ? "Uploading..." : "Upload Image"}
                </Button>
              </div>
            </div>

            {/* Tech Stack with Suggestions */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Tech Stack</label>
              <Command>
                <CommandInput
                  placeholder="Search or add technology..."
                  value={techInput}
                  onChange={(e) => setTechInput((e.target as HTMLInputElement).value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                />
                <CommandList>
                  {techOptions
                    .filter((t) => t.toLowerCase().includes(techInput.toLowerCase()))
                    .map((tech) => (
                      <CommandItem
                        key={tech}
                        onSelect={() => {
                          setTechInput(tech);
                          addTech();
                        }}
                      >
                        {tech}
                      </CommandItem>
                    ))}
                </CommandList>
              </Command>

              {/* Already added */}
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.tech_stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20 flex items-center gap-2"
                  >
                    {tech}
                    <button onClick={() => removeTech(tech)}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Suggestions from GitHub */}
              {suggestedTechs.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Suggested from GitHub:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedTechs.map((s) => (
                      <button
                        key={s}
                        onClick={() =>
                          !formData.tech_stack.includes(s) &&
                          setFormData((p: any) => ({ ...p, tech_stack: [...p.tech_stack, s] }))
                        }
                        className="px-3 py-1 bg-muted/50 hover:bg-primary/20 text-sm rounded-full"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                value={formData.github_url}
                onChange={(e) =>
                  setFormData((p: any) => ({ ...p, github_url: e.target.value }))
                }
                placeholder="GitHub URL"
                type="url"
              />
              <Input
                value={formData.live_url}
                onChange={(e) =>
                  setFormData((p: any) => ({ ...p, live_url: e.target.value }))
                }
                placeholder="Live Project URL"
                type="url"
              />
            </div>

            {/* Featured Toggle */}
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) =>
                  setFormData((p: any) => ({ ...p, featured: e.target.checked }))
                }
              />
              <span>Featured Project</span>
            </label>
          </div>

          <div className="flex gap-2 mt-6">
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="w-4 h-4" /> Save
            </Button>
            <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
              <X className="w-4 h-4" /> Cancel
            </Button>
          </div>
        </motion.div>
      )}

      {/* Reorderable Projects List */}
      <Reorder.Group axis="y" values={projects || []} onReorder={() => {}}>
        {projects?.map((project) => (
          <Reorder.Item key={project.id} value={project}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card/50 rounded-lg p-6 border border-border/20 flex items-start gap-4 hover:shadow-lg transition"
            >
              <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
              <div className="w-20 h-16 rounded-lg overflow-hidden border border-border/20">
                <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium flex items-center gap-2">
                    {project.title}
                    {project.featured && (
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
                  </h4>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(project)}>
                      <Edit className="w-4 h-4" /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive"
                      onClick={() => handleDelete(project.id)}
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {project.tech_stack.slice(0, 3).map((t: string) => (
                    <span key={t} className="px-2 py-1 bg-muted/50 rounded">{t}</span>
                  ))}
                  {project.tech_stack.length > 3 && (
                    <span className="px-2 py-1 bg-muted/50 rounded">
                      +{project.tech_stack.length - 3} more
                    </span>
                  )}
                </div>
                <div className="flex gap-3 mt-2 text-sm text-muted-foreground">
                  {project.github_url && <a href={project.github_url} target="_blank"><Github className="w-4 h-4 inline" /> GitHub</a>}
                  {project.live_url && <a href={project.live_url} target="_blank"><Globe className="w-4 h-4 inline" /> Live</a>}
                </div>
              </div>
            </motion.div>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {projects?.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <FolderOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No projects added yet</p>
          <p className="text-sm">Click "Add Project" to get started</p>
        </div>
      )}
    </div>
  );
};
