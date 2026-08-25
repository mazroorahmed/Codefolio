import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { FiTrash2, FiPlus } from 'react-icons/fi';

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools', 'Other'];

// Color mapping so each category gets a distinct badge color
const categoryColors = {
  Frontend:  'bg-blue-100 text-blue-700',
  Backend:   'bg-green-100 text-green-700',
  Database:  'bg-yellow-100 text-yellow-700',
  Tools:     'bg-purple-100 text-purple-700',
  Other:     'bg-gray-100 text-gray-700',
};

const SkillsPage = () => {
  const { user, setUser } = useAuth();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { category: 'Frontend' },
  });

  // Load skills from the user object in context
  useEffect(() => {
    if (user?.skills) setSkills(user.skills);
  }, [user]);

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/profile/skills', data);
      // Backend returns the full updated skills array
      setSkills(res.data);
      setUser(prev => ({ ...prev, skills: res.data }));
      reset({ name: '', category: 'Frontend' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add skill.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (skillId) => {
    setDeletingId(skillId);
    try {
      const res = await api.delete(`/profile/skills/${skillId}`);
      setSkills(res.data);
      setUser(prev => ({ ...prev, skills: res.data }));
    } catch (err) {
      setError('Failed to delete skill.');
    } finally {
      setDeletingId(null);
    }
  };

  // Group skills by their category for a clean display
  const groupedSkills = CATEGORIES.reduce((acc, cat) => {
    const items = skills.filter(s => s.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Skills</h1>
      <p className="text-gray-500 mb-6">Add technologies and tools to your portfolio.</p>

      {/* Add Skill Form */}
      <div className="card mb-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Add a Skill</h2>

        {error && (
          <div className="mb-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              className="input"
              placeholder="e.g. React, Node.js, MongoDB"
              {...register('name', { required: 'Skill name is required' })}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <select className="input sm:w-36" {...register('category')}>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap" disabled={loading}>
            <FiPlus size={16} />
            {loading ? 'Adding...' : 'Add Skill'}
          </button>
        </form>
      </div>

      {/* Skills Display */}
      {skills.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-400 text-sm">No skills added yet. Add your first skill above.</p>
        </div>
      ) : (
        <div className="card space-y-5">
          {Object.entries(groupedSkills).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill._id}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${categoryColors[skill.category]}`}
                  >
                    {skill.name}
                    <button
                      onClick={() => handleDelete(skill._id)}
                      disabled={deletingId === skill._id}
                      className="hover:opacity-70 transition-opacity ml-1"
                      title="Remove skill"
                    >
                      <FiTrash2 size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillsPage;
