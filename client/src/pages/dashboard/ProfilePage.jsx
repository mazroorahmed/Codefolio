import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import { updateProfile as apiUpdateProfile } from '../../services/api';
import LivePreviewPanel from '../../components/LivePreviewPanel';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,                   // ← watch() gives us live form values as the user types
    formState: { errors },
  } = useForm();

  // Pre-fill the form with saved user data when the component mounts
  useEffect(() => {
    if (user) {
      reset({
        name:         user.name         || '',
        username:     user.username     || '',
        bio:          user.bio          || '',
        location:     user.location     || '',
        profileImage: user.profileImage || '',
        github:       user.github       || '',
        linkedin:     user.linkedin     || '',
        twitter:      user.twitter      || '',
        resumeUrl:    user.resumeUrl    || '',
      });
    }
  }, [user, reset]);

  /*
    watch() subscribes to ALL form field values and returns a fresh object
    every time any field changes. React Hook Form does this efficiently —
    it only re-renders this component when a watched value changes.
    We pass liveFormValues down to LivePreviewPanel so the preview updates
    immediately as the user types, without saving to the database.
  */
  const liveFormValues = watch();

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess('');
    setError('');
    try {
      const res = await apiUpdateProfile(data);
      // Update AuthContext so the sidebar name/avatar reflects the saved data
      setUser(prev => ({ ...prev, ...res.data }));
      setSuccess('Profile saved successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    /*
      Layout:
        Mobile / tablet  → stacked vertically (form on top, preview below)
        Desktop (xl+)    → two columns side by side (form left, preview right)

      We use xl: breakpoint so the preview panel only appears on wide screens
      where there is actually enough room for both columns.
    */
    <div className="xl:flex xl:gap-6 xl:items-start">

      {/* ── LEFT COLUMN: Edit Form ── */}
      <div className="xl:w-[420px] xl:flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Profile</h1>
        <p className="text-gray-500 text-sm mb-6">
          Your portfolio updates live on the right as you type.
        </p>

        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
          {/* Name + Username */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name</label>
              <input
                className="input"
                placeholder="Masroor Ahmed"
                {...register('name')}
              />
            </div>
            <div>
              <label className="label">
                Username <span className="text-red-500">*</span>
              </label>
              <input
                className="input"
                placeholder="masroor"
                {...register('username', {
                  required: 'Username is required',
                  pattern: {
                    value: /^[a-z0-9_]+$/,
                    message: 'Lowercase letters, numbers and underscores only',
                  },
                })}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>
              )}
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="label">Bio</label>
            <textarea
              className="input resize-none"
              rows={3}
              placeholder="Full-stack developer passionate about building great products..."
              {...register('bio')}
            />
          </div>

          {/* Location */}
          <div>
            <label className="label">Location</label>
            <input
              className="input"
              placeholder="Karachi, Pakistan"
              {...register('location')}
            />
          </div>

          {/* Profile Image URL */}
          <div>
            <label className="label">Profile Image URL</label>
            <input
              className="input"
              placeholder="https://..."
              {...register('profileImage')}
            />
          </div>

          {/* Social links */}
          <div className="border-t border-gray-100 pt-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Social Links</p>
            <div className="space-y-3">
              <div>
                <label className="label">GitHub URL</label>
                <input
                  className="input"
                  placeholder="https://github.com/username"
                  {...register('github')}
                />
              </div>
              <div>
                <label className="label">LinkedIn URL</label>
                <input
                  className="input"
                  placeholder="https://linkedin.com/in/username"
                  {...register('linkedin')}
                />
              </div>
              <div>
                <label className="label">Twitter URL</label>
                <input
                  className="input"
                  placeholder="https://twitter.com/username"
                  {...register('twitter')}
                />
              </div>
              <div>
                <label className="label">Resume URL</label>
                <input
                  className="input"
                  placeholder="https://drive.google.com/..."
                  {...register('resumeUrl')}
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>

        {/* Mobile/tablet: show a small note instead of the full live preview panel */}
        <p className="xl:hidden text-xs text-gray-400 mt-4 text-center">
          Open on a wider screen to see the live preview panel.
        </p>
      </div>

      {/* ── RIGHT COLUMN: Live Preview (desktop only) ── */}
      <div className="hidden xl:block xl:flex-1 xl:sticky xl:top-6">
        {/*
          sticky + top-6 keeps the preview panel in view while the user
          scrolls down through the long form on the left.
        */}
        <LivePreviewPanel
          liveData={liveFormValues}
          savedUser={user}
        />
      </div>

    </div>
  );
};

export default ProfilePage;
