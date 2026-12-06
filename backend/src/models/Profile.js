import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    details: { type: String, default: '', trim: true },
  },
  { _id: true }
);

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    date: { type: String, default: '', trim: true },
    credentialUrl: { type: String, default: '', trim: true },
  },
  { _id: true }
);

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    github: { type: String, default: '', trim: true },
    linkedin: { type: String, default: '', trim: true },
    about: { type: String, required: true, trim: true },
    profileImageUrl: { type: String, default: '', trim: true },
    resumePdfUrl: { type: String, default: '', trim: true },
    education: [educationSchema],
    certificates: [certificateSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
