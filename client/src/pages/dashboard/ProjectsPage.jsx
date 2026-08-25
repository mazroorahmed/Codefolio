import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';

// ProjectForm — used for both Add and Edit
const ProjectForm = ({ defaultValues, onSubmit, onCancel, loading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="label">Title <span className="text-red-500">*</span></label>
        <input
          className="input"
          placeholder="My Awesome Project"
          {...register('title', { required: 'Project title is required' })}
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
      </div>

      <div>
        <label className="label">Description</label>
        <textarea
          className="input resize-none"
          rows={3}
          placeholder="A brief description of what this project does..."
          {...register('description')}
        />
      </div>

      <div>
        <label className="label">Technologies <span className="text-gray-400 text-xs">(comma separated)</span></label>
        <input
          className="input"
          placeholder="React, Node.js, MongoDB"
          {...register('techStack')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">GitHub URL</label>
          <input className="input" placeholder="https://github.com/..." {...register('githubUrl')} />
        </div>
        <div>
          <label className="label">Live Demo URL</label>
          <input className="input" placeholder="https://..." {...register('liveUrl')} />
        </div>
      </div>

      <div>
        <label className="label">Image URL</label>
        <input className="input" placeholder="https://..." {...register('imageUrl')} />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Saving...' : 'Save Project'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

const ProjectsPage = () => {
  const { user, setUser } = useAuth();
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);      // show add form
  const [editingProject, setEditingProject] = useState(null); // project being edited
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.projects) setProjects(user.projects);
  }, [user]);

  // Convert techStack array back to comma string for the edit form
  const projectToFormValues = (project) => ({
    ...project,
    techStack: Array.isArray(project.techStack) ? project.techStack.join(', ') : project.techStack,
  });

  const handleAdd = async (data) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/profile/projects', data);
      setProjects(res.data);
      setUser(prev => ({ ...prev, projects: res.data }));
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add project.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (data) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.put(`/profile/projects/${editingProject._id}`, data);
      setProjects(res.data);
      setUser(prev => ({ ...prev, projects: res.data }));
      setEditingProject(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update project.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId) => {
    if (!window.confirm('Delete this project?')) return;
    setDeletingId(projectId);
    try {
      const res = await api.delete(`/profile/projects/${projectId}`);
      setProjects(res.data);
      setUser(prev => ({ ...prev, projects: res.data }));
    } catch (err) {
      setError('Failed to delete project.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
        {!showForm && !editingProject && (
          <button
            className="btn-primary flex items-center gap-2 text-sm"
            onClick={() => setShowForm(true)}
          >
            <FiPlus size={16} />
            Add Project
          </button>
        )}
      </div>
      <p className="text-gray-500 mb-6">Showcase your best work on your portfolio.</p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Add project form */}
      {showForm && (
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-800">New Project</h2>
            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">
              <FiX size={18} />
            </button>
          </div>
          <ProjectForm
            defaultValues={{}}
            onSubmit={handleAdd}
            onCancel={() => setShowForm(false)}
            loading={loading}
          />
        </div>
      )}

      {/* Projects list */}
      {projects.length === 0 && !showForm ? (
        <div className="card text-center py-16">
          <FiFolder size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400 text-sm">No projects yet. Add your first project above.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project._id} className="card">
              {/* Edit form inline */}
              {editingProject?._id === project._id ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-semibold text-gray-800">Edit Project</h2>
                    <button onClick={() => setEditingProject(null)} className="text-gray-400 hover:text-gray-600">
                      <FiX size={18} />
                    </button>
                  </div>
                  <ProjectForm
                    defaultValues={projectToFormValues(project)}
                    onSubmit={handleUpdate}
                    onCancel={() => setEditingProject(null)}
                    loading={loading}
                  />
                </>
              ) : (
                /* Project card display */
                <div className="flex gap-4">
                  {/* Project image */}
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      onError={(e) => e.target.style.display = 'none'}
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-gray-800">{project.title}</h3>
                      {/* Action buttons */}
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => setEditingProject(project)}
                          className="text-gray-400 hover:text-primary-600 transition-colors"
                          title="Edit"
                        >
                          <FiEdit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(project._id)}
                          disabled={deletingId === project._id}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {project.description && (
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{project.description}</p>
                    )}

                    {/* Tech stack badges */}
                    {project.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex gap-3 mt-2">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer"
                          className="text-xs text-gray-500 hover:text-primary-600 flex items-center gap-1">
                          <FiGithub size={12} /> GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer"
                          className="text-xs text-gray-500 hover:text-primary-600 flex items-center gap-1">
                          <FiExternalLink size={12} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
