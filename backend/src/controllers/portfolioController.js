import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';

export const getPortfolio = async (_req, res, next) => {
  try {
    const [profile, skills, experiences, projects] = await Promise.all([
      Profile.findOne().lean(),
      Skill.find().sort({ order: 1, name: 1 }).lean(),
      Experience.find().sort({ order: 1, createdAt: 1 }).lean(),
      Project.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    res.json({ profile, skills, experiences, projects });
  } catch (error) {
    next(error);
  }
};
