const User = require('../models/User');

// -------------------------------------------------------------------
// @route   POST /api/projects
// @desc    Add a new project to the logged-in user's profile
// @access  Private
// -------------------------------------------------------------------
const addProject = async (req, res) => {
  const { title, description, techStack, githubUrl, liveUrl, imageUrl } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Project title is required' });
  }

  try {
    const user = await User.findById(req.user._id);

    // Build the new project object
    const newProject = {
      title,
      description: description || '',
      // techStack comes in as a comma-separated string from the form, convert to array
      techStack: Array.isArray(techStack)
        ? techStack
        : techStack ? techStack.split(',').map(t => t.trim()).filter(Boolean) : [],
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      imageUrl: imageUrl || '',
    };

    // Push the new project into the projects array
    user.projects.push(newProject);
    await user.save();

    // Return just the updated projects array
    res.status(201).json(user.projects);
  } catch (error) {
    console.error('Add project error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   PUT /api/projects/:id
// @desc    Update an existing project
// @access  Private
// -------------------------------------------------------------------
const updateProject = async (req, res) => {
  const { title, description, techStack, githubUrl, liveUrl, imageUrl } = req.body;

  try {
    const user = await User.findById(req.user._id);

    // Find the specific project by its subdocument _id
    const project = user.projects.id(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Update only the fields that were provided
    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (techStack !== undefined) {
      project.techStack = Array.isArray(techStack)
        ? techStack
        : techStack.split(',').map(t => t.trim()).filter(Boolean);
    }
    if (githubUrl !== undefined) project.githubUrl = githubUrl;
    if (liveUrl !== undefined) project.liveUrl = liveUrl;
    if (imageUrl !== undefined) project.imageUrl = imageUrl;

    await user.save();
    res.json(user.projects);
  } catch (error) {
    console.error('Update project error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   DELETE /api/projects/:id
// @desc    Delete a project
// @access  Private
// -------------------------------------------------------------------
const deleteProject = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const project = user.projects.id(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Remove the subdocument from the array
    project.deleteOne();
    await user.save();

    res.json(user.projects);
  } catch (error) {
    console.error('Delete project error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addProject, updateProject, deleteProject };
