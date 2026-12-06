import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Database', 'Tools & Deployment'],
      required: true,
    },
    proficiency: { type: Number, min: 10, max: 100, default: 80 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
