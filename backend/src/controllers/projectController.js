import Project from '../models/Project.js';

export const getProjects = async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const getProjectBySlug = async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
};
