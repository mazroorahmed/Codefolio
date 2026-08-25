import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import templateMap from '../../templates/templateMap';
import { FiExternalLink, FiLayout } from 'react-icons/fi';

const PreviewPage = () => {
  const { user } = useAuth();

  // Pick the correct template component based on the user's saved templateId
  const TemplateComponent = templateMap[user?.templateId] || templateMap.minimal;

  // Check if the profile has enough data to be worth previewing
  const isProfileEmpty = !user?.bio && !user?.name && (user?.projects?.length || 0) === 0;

  return (
    <div>
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Preview</h1>
          <p className="text-gray-500 text-sm mt-1">
            Previewing the{' '}
            <span className="font-semibold capitalize text-gray-700">
              {user?.templateId || 'minimal'}
            </span>{' '}
            template with your real data.
          </p>
        </div>

        <div className="flex gap-2">
          {/* Quick link to change template */}
          <Link
            to="/dashboard/templates"
            className="btn-secondary flex items-center gap-2 text-sm"
          >
            <FiLayout size={14} />
            Change Template
          </Link>

          {/* Open live public URL in new tab */}
          <Link
            to={`/portfolio/${user?.username}`}
            target="_blank"
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <FiExternalLink size={14} />
            Open Live URL
          </Link>
        </div>
      </div>

      {/* Warning if profile is mostly empty */}
      {isProfileEmpty && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-lg text-sm">
          Your profile looks a bit empty.{' '}
          <Link to="/dashboard/profile" className="font-medium underline">
            Add your bio and projects
          </Link>{' '}
          to see a full preview.
        </div>
      )}

      {/* Fake browser window containing the rendered template */}
      <div className="rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        {/* Fake browser chrome bar */}
        <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="ml-3 text-xs text-gray-400 font-mono">
            codefolio.dev/portfolio/{user?.username}
          </span>
        </div>

        {/* Scrollable template preview area */}
        <div className="overflow-y-auto max-h-[72vh]">
          <TemplateComponent user={user || {}} />
        </div>
      </div>
    </div>
  );
};

export default PreviewPage;
