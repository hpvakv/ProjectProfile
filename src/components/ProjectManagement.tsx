import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

interface Project {
  _id: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  order: number;
}

interface ProjectFormData {
  title: string;
  date: string;
  description: string;
  tags: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  order: number;
}

export default function ProjectManagement() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    date: '',
    description: '',
    tags: '',
    githubUrl: '',
    liveDemoUrl: '',
    featured: false,
    order: 0
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('http://localhost:5000/v1/ankitverma969/projects');
      const data = await response.json();

      if (response.ok) {
        setProjects(data.projects);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ProjectFormData, value: string | boolean | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      date: '',
      description: '',
      tags: '',
      githubUrl: '',
      liveDemoUrl: '',
      featured: false,
      order: 0
    });
    setEditingProject(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.date || !formData.description || !formData.githubUrl || !formData.liveDemoUrl) {
      toast.error('Please fill in all required fields');
      return;
    }

    const token = localStorage.getItem('adminToken');
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);

    const projectData = {
      title: formData.title,
      date: formData.date,
      description: formData.description,
      tags: tagsArray,
      githubUrl: formData.githubUrl,
      liveDemoUrl: formData.liveDemoUrl,
      featured: formData.featured,
      order: formData.order
    };

    try {
      const url = editingProject
        ? `http://localhost:5000/v1/ankitverma969/projects/${editingProject._id}`
        : 'http://localhost:5000/v1/ankitverma969/projects';

      const method = editingProject ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(editingProject ? 'Project updated successfully' : 'Project created successfully');
        setIsDialogOpen(false);
        resetForm();
        fetchProjects();
      } else {
        toast.error(data.error || 'Failed to save project');
      }
    } catch (err) {
      console.error('Error saving project:', err);
      toast.error('Failed to save project');
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      date: project.date,
      description: project.description,
      tags: project.tags.join(', '),
      githubUrl: project.githubUrl,
      liveDemoUrl: project.liveDemoUrl,
      featured: project.featured,
      order: project.order
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) {
      return;
    }

    const token = localStorage.getItem('adminToken');

    try {
      const response = await fetch(`http://localhost:5000/v1/ankitverma969/projects/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Project deleted successfully');
        fetchProjects();
      } else {
        toast.error(data.error || 'Failed to delete project');
      }
    } catch (err) {
      console.error('Error deleting project:', err);
      toast.error('Failed to delete project');
    }
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    resetForm();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Project Management</CardTitle>
            <CardDescription>
              Add, edit, or remove projects from your portfolio
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingProject(null)}>
                <Plus size={16} />
                Add Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
                <DialogDescription>
                  Fill in the project details below
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">Project Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Intelligent WhatsApp Reply Engine"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    placeholder="Jan 2024 - Present"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Describe your project..."
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="tags">Tags (comma-separated)</Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => handleInputChange('tags', e.target.value)}
                    placeholder="React.js, Node.js, MongoDB"
                  />
                </div>

                <div>
                  <Label htmlFor="githubUrl">GitHub URL *</Label>
                  <Input
                    id="githubUrl"
                    value={formData.githubUrl}
                    onChange={(e) => handleInputChange('githubUrl', e.target.value)}
                    placeholder="https://github.com/username/repo"
                    type="url"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="liveDemoUrl">Live Demo URL *</Label>
                  <Input
                    id="liveDemoUrl"
                    value={formData.liveDemoUrl}
                    onChange={(e) => handleInputChange('liveDemoUrl', e.target.value)}
                    placeholder="https://example.com"
                    type="url"
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="featured">Featured Project</Label>
                    <p className="text-sm text-gray-500">Show a featured badge on this project</p>
                  </div>
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => handleInputChange('featured', checked)}
                  />
                </div>

                <div>
                  <Label htmlFor="order">Display Order</Label>
                  <Input
                    id="order"
                    value={formData.order}
                    onChange={(e) => handleInputChange('order', parseInt(e.target.value) || 0)}
                    type="number"
                    placeholder="0"
                  />
                  <p className="text-sm text-gray-500 mt-1">Lower numbers appear first</p>
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingProject ? 'Update Project' : 'Create Project'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No projects yet. Add your first project!</p>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project._id} className="flex items-start justify-between p-4 border rounded-lg bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    {project.featured && (
                      <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{project.date}</p>
                  <p className="text-sm text-gray-700 mb-2">{project.description}</p>
                  {project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.tags.map((tag, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4 text-sm text-blue-600">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button onClick={() => handleEdit(project)} variant="outline" size="sm">
                    <Edit size={16} />
                  </Button>
                  <Button onClick={() => handleDelete(project._id)} variant="destructive" size="sm">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
