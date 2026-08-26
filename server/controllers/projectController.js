import User from '../models/User.js';

// Helper: normalise techStack — accepts a comma-separated string or array
const parseTechStack = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value.split(',').map((t) => t.trim()).filter(Boolean);
};

// -------------------------------------------------------------------
// @route   POST /api/profile/projects
// @access  Private
// -------------------------------------------------------------------
const addProject = async (req, res) => {
  const { title, description, techStack, githubUrl, liveUrl, imageUrl } = req.body;

  if (!title) return res.status(400).json({ message: 'Project title is required' });

  try {
    const user = await User.findById(req.user._id);
    user.projects.push({
      title,
      description: description || '',
      techStack:   parseTechStack(techStack),
      githubUrl:   githubUrl || '',
      liveUrl:     liveUrl   || '',
      imageUrl:    imageUrl  || '',
    });
    await user.save();
    res.status(201).json(user.projects);
  } catch (error) {
    console.error('Add project error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   PUT /api/profile/projects/:id
// @access  Private
// -------------------------------------------------------------------
const updateProject = async (req, res) => {
  const { title, description, techStack, githubUrl, liveUrl, imageUrl } = req.body;

  try {
    const user    = await User.findById(req.user._id);
    const project = user.projects.id(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (title       !== undefined) project.title       = title;
    if (description !== undefined) project.description = description;
    if (techStack   !== undefined) project.techStack   = parseTechStack(techStack);
    if (githubUrl   !== undefined) project.githubUrl   = githubUrl;
    if (liveUrl     !== undefined) project.liveUrl     = liveUrl;
    if (imageUrl    !== undefined) project.imageUrl    = imageUrl;

    await user.save();
    res.json(user.projects);
  } catch (error) {
    console.error('Update project error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   DELETE /api/profile/projects/:id
// @access  Private
// -------------------------------------------------------------------
const deleteProject = async (req, res) => {
  try {
    const user    = await User.findById(req.user._id);
    const project = user.projects.id(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    project.deleteOne();
    await user.save();
    res.json(user.projects);
  } catch (error) {
    console.error('Delete project error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

export { addProject, updateProject, deleteProject };
