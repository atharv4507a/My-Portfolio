import Skill from '../models/Skill.js';

export const getSkills = async (_req, res, next) => {
  try {
    const skills = await Skill.find().sort({ order: 1, name: 1 }).lean();
    res.json(skills);
  } catch (error) {
    next(error);
  }
};
