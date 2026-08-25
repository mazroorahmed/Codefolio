require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// ─── Demo user definitions ───────────────────────────────────────────────────
const demoUsers = [
  {
    username: 'demo1',
    name: 'Alex Morgan',
    email: 'demo1@codefolio.dev',
    password: 'demo123',
    bio: 'Full-stack developer with 3 years of experience building web applications using the MERN stack. Passionate about clean code, great UX, and open source.',
    location: 'San Francisco, CA',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    resumeUrl: '',
    templateId: 'minimal',
    skills: [
      { name: 'React', category: 'Frontend' },
      { name: 'JavaScript', category: 'Frontend' },
      { name: 'Tailwind CSS', category: 'Frontend' },
      { name: 'Node.js', category: 'Backend' },
      { name: 'Express.js', category: 'Backend' },
      { name: 'MongoDB', category: 'Database' },
      { name: 'Git', category: 'Tools' },
    ],
    projects: [
      {
        title: 'CodeFolio',
        description: 'A full-stack MERN portfolio builder where developers can create, customize, and share their portfolio with a public URL.',
        techStack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80',
      },
      {
        title: 'Task Manager App',
        description: 'A Kanban-style task management application with drag and drop, user authentication, and real-time updates.',
        techStack: ['React', 'Express.js', 'MongoDB', 'JWT'],
        githubUrl: 'https://github.com',
        liveUrl: '',
        imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80',
      },
      {
        title: 'Weather Dashboard',
        description: 'A weather app that shows current conditions and 5-day forecasts using the OpenWeather API.',
        techStack: ['React', 'Axios', 'OpenWeather API'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        imageUrl: 'https://images.unsplash.com/photo-1504608524841-42584120d693?w=600&q=80',
      },
    ],
  },
  {
    username: 'demo2',
    name: 'Sam Rivera',
    email: 'demo2@codefolio.dev',
    password: 'demo123',
    bio: 'Backend engineer and open source contributor. I build scalable APIs, love DevOps tooling, and write about software architecture in my spare time.',
    location: 'Austin, TX',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam',
    resumeUrl: '',
    templateId: 'dark',
    skills: [
      { name: 'Node.js', category: 'Backend' },
      { name: 'Python', category: 'Backend' },
      { name: 'Express.js', category: 'Backend' },
      { name: 'PostgreSQL', category: 'Database' },
      { name: 'MongoDB', category: 'Database' },
      { name: 'Docker', category: 'Tools' },
      { name: 'Linux', category: 'Tools' },
      { name: 'React', category: 'Frontend' },
    ],
    projects: [
      {
        title: 'REST API Boilerplate',
        description: 'A production-ready Express.js REST API boilerplate with JWT auth, rate limiting, validation, and MongoDB integration.',
        techStack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        githubUrl: 'https://github.com',
        liveUrl: '',
        imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
      },
      {
        title: 'DevBlog',
        description: 'A markdown-based developer blog platform with syntax highlighting, tags, and a minimal reading experience.',
        techStack: ['React', 'Node.js', 'PostgreSQL', 'Markdown'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80',
      },
    ],
  },
];

// ─── Seed function ────────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    for (const demoUser of demoUsers) {
      // Check if user already exists — skip if so (safe to re-run the script)
      const exists = await User.findOne({ username: demoUser.username });
      if (exists) {
        console.log(`⚠  User "@${demoUser.username}" already exists — skipping`);
        continue;
      }

      // Hash the password before saving
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(demoUser.password, salt);

      await User.create({
        ...demoUser,
        password: hashedPassword,
      });

      console.log(`✓  Created demo user: @${demoUser.username} (${demoUser.templateId} template)`);
    }

    console.log('\nSeed complete.');
    console.log('─────────────────────────────────────');
    console.log('Demo 1 → http://localhost:3000/portfolio/demo1  (Minimal template)');
    console.log('Demo 2 → http://localhost:3000/portfolio/demo2  (Dark template)');
    console.log('─────────────────────────────────────');
  } catch (error) {
    console.error('Seed error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

seed();
