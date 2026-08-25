const mongoose = require('mongoose');

// --- Sub-schema for a single Skill ---
// Each skill has a name and a category (e.g. "React" in "Frontend")
const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    // Only these values are allowed for category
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
  // Comma-separated or array of tech names e.g. ["React", "Node.js"]
  techStack: {
    type: [String],
    default: [],
  },
  githubUrl: {
    type: String,
    trim: true,
    default: '',
  },
  liveUrl: {
    type: String,
    trim: true,
    default: '',
  },
  imageUrl: {
    type: String,
    trim: true,
    default: '',
  },
});

// --- Main User Schema ---
const userSchema = new mongoose.Schema(
  {
    // --- Auth fields ---
    username: {
      type: String,
      required: true,
      unique: true,       // No two users can have the same username
      trim: true,
      lowercase: true,    // Always store as lowercase e.g. "masroor"
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },

    // --- Profile fields ---
    name: {
      type: String,
      trim: true,
      default: '',
    },
    bio: {
      type: String,
      trim: true,
      default: '',
    },
    profileImage: {
      type: String,   // URL to profile image
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },

    // --- Social / contact links ---
    github: {
      type: String,
      trim: true,
      default: '',
    },
    linkedin: {
      type: String,
      trim: true,
      default: '',
    },
    twitter: {
      type: String,
      trim: true,
      default: '',
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '',
    },

    // --- Skills array (uses skillSchema defined above) ---
    skills: {
      type: [skillSchema],
      default: [],
    },

    // --- Projects array (uses projectSchema defined above) ---
    projects: {
      type: [projectSchema],
      default: [],
    },

    // --- Template selection ---
    // "minimal" = Minimal Professional template
    // "dark"    = Dark Developer template
    templateId: {
      type: String,
      enum: ['minimal', 'dark'],
      default: 'minimal',
    },

    // --- Placeholder for future premium features ---
    // We're not implementing payments in this MVP
    isPremium: {
      type: Boolean,
      default: false,
    },

    // --- Custom domain (simulated MVP) ---
    // The user can store a domain like "www.mysite.com" here.
    // Real DNS/CNAME setup is outside this MVP — this is a demonstration only.
    customDomain: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields to every document
    timestamps: true,
  }
);

// Export the model so we can use it in controllers
const User = mongoose.model('User', userSchema);

module.exports = User;
