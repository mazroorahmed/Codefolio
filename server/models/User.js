import mongoose from 'mongoose';

// --- Sub-schema for a single Skill ---
const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Frontend', 'Backend', 'Database', 'Tools', 'Other'],
    default: 'Other',
  },
});

// --- Sub-schema for a single Project ---
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  techStack: {
    type: [String],
    default: [],
  },
  githubUrl:  { type: String, trim: true, default: '' },
  liveUrl:    { type: String, trim: true, default: '' },
  imageUrl:   { type: String, trim: true, default: '' },
});

// --- Main User Schema ---
const userSchema = new mongoose.Schema(
  {
    // Auth
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    email:    { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },

    // Profile
    name:         { type: String, trim: true, default: '' },
    bio:          { type: String, trim: true, default: '' },
    profileImage: { type: String, trim: true, default: '' },
    location:     { type: String, trim: true, default: '' },

    // Social links
    github:    { type: String, trim: true, default: '' },
    linkedin:  { type: String, trim: true, default: '' },
    twitter:   { type: String, trim: true, default: '' },
    resumeUrl: { type: String, trim: true, default: '' },

    // Embedded arrays
    skills:   { type: [skillSchema],   default: [] },
    projects: { type: [projectSchema], default: [] },

    // Template: "minimal" or "dark"
    templateId: {
      type: String,
      enum: ['minimal', 'dark'],
      default: 'minimal',
    },

    // Premium placeholder — no payments in this MVP
    isPremium: { type: Boolean, default: false },

    // Custom domain — simulated MVP (no real DNS)
    customDomain: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

export default User;
