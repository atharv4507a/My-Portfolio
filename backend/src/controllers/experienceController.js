import Experience from '../models/Experience.js';

export const getExperiences = async (_req, res, next) => {
  try {
    const experiences = await Experience.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json(experiences);
  } catch (error) {
    next(error);
  }
};
