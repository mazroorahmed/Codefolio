import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { FiCheck, FiExternalLink } from 'react-icons/fi';

// Template options shown on the selection page
const templates = [
  {
    id: 'minimal',
    name: 'Minimal Professional',
    description: 'Clean, light design with a professional look. Perfect for corporate and business roles.',
    colors: ['#ffffff', '#f9fafb', '#111827', '#2563eb'],
    preview: {
      bg: 'bg-white',
      accent: 'bg-blue-600',
      text: 'text-gray-800',
      badge: 'bg-blue-50 text-blue-700 border border-blue-200',
    },
  },
  {
    id: 'dark',
    name: 'Dark Developer',
    description: 'Modern dark theme with a developer aesthetic. Great for software engineers and designers.',
    colors: ['#111827', '#1f2937', '#4ade80', '#374151'],
    preview: {
      bg: 'bg-gray-900',
      accent: 'bg-green-400',
      text: 'text-white',
      badge: 'bg-gray-700 text-gray-300 border border-gray-600',
    },
  },
];

const TemplatesPage = () => {
  const { user, setUser } = useAuth();
  const [saving, setSaving] = useState(null); // which template is being saved
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSelect = async (templateId) => {
    // Don't save if it's already selected
    if (templateId === user?.templateId) return;

    setSaving(templateId);
    setSuccess('');
    setError('');

    try {
      const res = await api.put('/profile/template', { templateId });
      // Update the user in context so the change is reflected immediately
      setUser(prev => ({ ...prev, templateId: res.data.templateId }));
      setSuccess(`Template changed to "${templateId}"`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save template.');
    } finally {
      setSaving(null);
    }
  };

  const currentTemplate = user?.templateId || 'minimal';

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Templates</h1>
      <p className="text-gray-500 mb-6">Choose how your public portfolio looks.</p>

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
          ✓ {success}
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {templates.map((template) => {
          const isActive = currentTemplate === template.id;
          const isSaving = saving === template.id;

          return (
            <div
              key={template.id}
              className={`rounded-xl border-2 overflow-hidden transition-all
                ${isActive ? 'border-primary-500 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
            >
              {/* Template mini-preview */}
              <div className={`${template.preview.bg} p-4 h-40 relative`}>
                {/* Fake nav bar */}
                <div className={`flex items-center justify-between mb-3 pb-2 border-b ${template.id === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className={`text-xs font-bold ${template.preview.text}`}>Portfolio</div>
                  <div className="flex gap-2">
                    {['About', 'Skills', 'Work'].map(link => (
                      <div key={link} className={`text-xs ${template.id === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{link}</div>
                    ))}
                  </div>
                </div>

                {/* Fake hero */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full ${template.preview.accent} opacity-80`} />
                  <div>
                    <div className={`h-2.5 w-24 rounded ${template.id === 'dark' ? 'bg-white' : 'bg-gray-800'} mb-1.5`} />
                    <div className={`h-1.5 w-32 rounded ${template.id === 'dark' ? 'bg-gray-600' : 'bg-gray-300'}`} />
                  </div>
                </div>

                {/* Fake skill badges */}
                <div className="flex gap-1.5 flex-wrap">
                  {['React', 'Node.js', 'MongoDB'].map(skill => (
                    <span key={skill} className={`text-xs px-2 py-0.5 rounded-full ${template.preview.badge}`}>
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Active badge */}
                {isActive && (
                  <div className="absolute top-2 right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <FiCheck size={10} /> Active
                  </div>
                )}
              </div>

              {/* Template info */}
              <div className="p-4 bg-white border-t border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-1">{template.name}</h3>
                <p className="text-xs text-gray-500 mb-4">{template.description}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleSelect(template.id)}
                    disabled={isActive || isSaving}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors
                      ${isActive
                        ? 'bg-primary-50 text-primary-600 cursor-default'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                      }`}
                  >
                    {isSaving ? 'Saving...' : isActive ? '✓ Selected' : 'Select'}
                  </button>

                  {/* Preview in new tab */}
                  <a
                    href={`/portfolio/${user?.username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors"
                    title="View your portfolio"
                  >
                    <FiExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Link to live portfolio */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-500 mb-1">Your live portfolio URL:</p>
        <a
          href={`/portfolio/${user?.username}`}
          target="_blank"
          rel="noreferrer"
          className="text-primary-600 font-mono font-medium hover:underline text-sm flex items-center gap-1"
        >
          /portfolio/{user?.username}
          <FiExternalLink size={13} />
        </a>
      </div>
    </div>
  );
};

export default TemplatesPage;
