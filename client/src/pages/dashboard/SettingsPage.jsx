import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import ProBadge from '../../components/ProBadge';

const SettingsPage = () => {
  const { user, setUser } = useAuth();
  const [domainLoading, setDomainLoading] = useState(false);
  const [domainSuccess, setDomainSuccess] = useState('');
  const [domainError, setDomainError] = useState('');

  const { register, handleSubmit } = useForm({
    defaultValues: { customDomain: user?.customDomain || '' },
  });

  const handleSaveDomain = async (data) => {
    setDomainLoading(true);
    setDomainSuccess('');
    setDomainError('');
    try {
      const res = await api.put('/profile/custom-domain', { customDomain: data.customDomain });
      setUser(prev => ({ ...prev, customDomain: res.data.customDomain }));
      setDomainSuccess('Custom domain saved.');
    } catch (err) {
      setDomainError(err.response?.data?.message || 'Failed to save domain.');
    } finally {
      setDomainLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Settings</h1>
        <p className="text-gray-500">Manage your account settings.</p>
      </div>

      {/* ── Premium Status ── */}
      <div className="card">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Account Status</h2>
        <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-200">
          <div>
            <p className="font-medium text-gray-800 flex items-center gap-2">
              {user?.isPremium ? (
                <>Premium Member <ProBadge /></>
              ) : (
                'Free Account'
              )}
            </p>
            <p className="text-sm text-gray-500 mt-0.5">
              {user?.isPremium
                ? 'You have access to all premium features.'
                : 'Upgrade to Pro to unlock custom domains and more.'}
            </p>
          </div>
          {/* isPremium is set manually in MongoDB for the demo.
              Payment/subscription is a future feature. */}
          {!user?.isPremium && (
            <span className="text-xs bg-gray-200 text-gray-500 px-3 py-1.5 rounded-full">
              Payments coming soon
            </span>
          )}
        </div>

        {user?.isPremium && (
          <p className="text-xs text-gray-400 mt-3">
            ★ Your PRO badge is visible on your public portfolio.
          </p>
        )}
      </div>

      {/* ── Custom Domain ── */}
      <div className="card">
        <h2 className="text-base font-semibold text-gray-800 mb-1">Custom Domain</h2>
        <p className="text-sm text-gray-500 mb-4">
          Enter a domain you own (e.g. <span className="font-mono">www.mysite.com</span>).
          CodeFolio will store it and display it as your intended domain.
        </p>

        {/* How it works note */}
        <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 text-xs mb-4">
          <strong>How it works (MVP):</strong> Your domain is saved and shown here.
          To make it work in production, you would point a CNAME record from your domain
          to this app's server. Real DNS configuration is outside this MVP scope.
        </div>

        <form onSubmit={handleSubmit(handleSaveDomain)} className="flex flex-col sm:flex-row gap-3">
          <input
            className="input flex-1 font-mono"
            placeholder="www.yoursite.com"
            {...register('customDomain')}
          />
          <button type="submit" className="btn-primary whitespace-nowrap" disabled={domainLoading}>
            {domainLoading ? 'Saving...' : 'Save Domain'}
          </button>
        </form>

        {domainSuccess && (
          <p className="text-green-600 text-sm mt-2">✓ {domainSuccess}</p>
        )}
        {domainError && (
          <p className="text-red-500 text-sm mt-2">{domainError}</p>
        )}

        {user?.customDomain && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 mb-1">Saved domain:</p>
            <p className="font-mono text-sm text-gray-800">{user.customDomain}</p>
            <p className="text-xs text-gray-400 mt-1">
              Points to: /portfolio/{user?.username}
            </p>
          </div>
        )}
      </div>

      {/* ── Account Info ── */}
      <div className="card">
        <h2 className="text-base font-semibold text-gray-800 mb-3">Account Info</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Username</span>
            <span className="font-mono text-gray-800">@{user?.username}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500">Email</span>
            <span className="text-gray-800">{user?.email}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-500">Member since</span>
            <span className="text-gray-800">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
                : '—'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
