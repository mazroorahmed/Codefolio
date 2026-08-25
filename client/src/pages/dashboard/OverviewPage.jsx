import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { FiUser, FiFolder, FiStar, FiLayout, FiExternalLink } from 'react-icons/fi';

const OverviewPage = () => {
  const { user } = useAuth();

  // Quick stats to show on the overview card
  const stats = [
    { label: 'Projects', value: user?.projects?.length || 0, icon: FiFolder, to: '/dashboard/projects' },
    { label: 'Skills', value: user?.skills?.length || 0, icon: FiStar, to: '/dashboard/skills' },
    { label: 'Template', value: user?.templateId || 'minimal', icon: FiLayout, to: '/dashboard/templates' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome back, {user?.name || user?.username} 👋</h1>
      <p className="text-gray-500 mb-6">Here's a quick look at your portfolio.</p>

      {/* Public portfolio link */}
      <div className="card mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500 mb-1">Your public portfolio URL</p>
          <p className="font-mono text-primary-600 font-medium">
            /portfolio/{user?.username}
          </p>
        </div>
        <Link
          to={`/portfolio/${user?.username}`}
          target="_blank"
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <FiExternalLink size={15} />
          View Portfolio
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {stats.map(({ label, value, icon: Icon, to }) => (
          <Link key={label} to={to} className="card hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-500 text-sm">{label}</span>
              <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center">
                <Icon size={18} className="text-primary-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 capitalize">{value}</p>
          </Link>
        ))}
      </div>

      {/* Profile completion hint */}
      <div className="card">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Complete your profile</h2>
        <div className="space-y-3">
          <CheckItem done={!!user?.name} label="Add your name" to="/dashboard/profile" />
          <CheckItem done={!!user?.bio} label="Write a bio" to="/dashboard/profile" />
          <CheckItem done={!!user?.profileImage} label="Add a profile image URL" to="/dashboard/profile" />
          <CheckItem done={(user?.projects?.length || 0) > 0} label="Add at least one project" to="/dashboard/projects" />
          <CheckItem done={(user?.skills?.length || 0) > 0} label="Add at least one skill" to="/dashboard/skills" />
        </div>
      </div>
    </div>
  );
};

// Small helper component for the checklist
const CheckItem = ({ done, label, to }) => (
  <Link to={to} className="flex items-center gap-3 group">
    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
      ${done ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
      {done && <span className="text-white text-xs">✓</span>}
    </div>
    <span className={`text-sm ${done ? 'text-gray-400 line-through' : 'text-gray-700 group-hover:text-primary-600'}`}>
      {label}
    </span>
  </Link>
);

export default OverviewPage;
