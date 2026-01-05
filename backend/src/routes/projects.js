import express from 'express';
import jwt from 'jsonwebtoken';
import Project from '../models/Project.js';

const router = express.Router();

const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.adminId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

router.get('/v1/ankitverma969/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json({
      success: true,
      projects
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

router.post('/v1/ankitverma969/projects', verifyToken, async (req, res) => {
  try {
    const { title, date, description, tags, githubUrl, liveDemoUrl, featured, order } = req.body;

    if (!title || !date || !description || !githubUrl || !liveDemoUrl) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const project = new Project({
      title,
      date,
      description,
      tags: tags || [],
      githubUrl,
      liveDemoUrl,
      featured: featured || false,
      order: order || 0
    });

    await project.save();

    res.json({
      success: true,
      message: 'Project created successfully',
      project
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

router.put('/v1/ankitverma969/projects/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, date, description, tags, githubUrl, liveDemoUrl, featured, order } = req.body;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    project.title = title || project.title;
    project.date = date || project.date;
    project.description = description || project.description;
    project.tags = tags !== undefined ? tags : project.tags;
    project.githubUrl = githubUrl || project.githubUrl;
    project.liveDemoUrl = liveDemoUrl || project.liveDemoUrl;
    project.featured = featured !== undefined ? featured : project.featured;
    project.order = order !== undefined ? order : project.order;
    project.updatedAt = Date.now();

    await project.save();

    res.json({
      success: true,
      message: 'Project updated successfully',
      project
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

router.delete('/v1/ankitverma969/projects/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await Project.deleteOne({ _id: id });

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

export default router;
