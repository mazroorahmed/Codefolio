import templateMap from '../templates/templateMap';

/**
 * LivePreviewPanel
 *
 * Renders a scaled-down, scrollable portfolio template using
 * the current live form values merged with the saved user data.
 *
 * Props:
 *   liveData  — object with the current form values (from RHF watch())
 *   savedUser — the full user object from AuthContext (has skills, projects, templateId, etc.)
 *
 * Why merge instead of using one or the other?
 *   - liveData has only the profile fields being edited (name, bio, etc.)
 *   - savedUser has skills, projects, templateId which are NOT in this form
 *   - Merging gives a complete user object the template can render
 */
const LivePreviewPanel = ({ liveData, savedUser }) => {
  // Merge: savedUser as base, liveData fields override the profile fields.
  // Skills, projects, templateId come from savedUser unchanged.
  const previewUser = {
    ...savedUser,
    ...liveData,
  };

  // Get the correct template component from the map
  const TemplateComponent = templateMap[savedUser?.templateId] || templateMap.minimal;

  return (
    <div className="flex flex-col h-full">
      {/* Panel header */}
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
          Live Preview
        </h2>
        <span className="text-xs text-gray-400 capitalize bg-gray-100 px-2 py-1 rounded">
          {savedUser?.templateId || 'minimal'} template
        </span>
      </div>

      {/* Fake browser chrome bar */}
      <div className="bg-gray-100 px-3 py-2 flex items-center gap-1.5 rounded-t-xl border border-b-0 border-gray-200 flex-shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-gray-400 font-mono truncate">
          /portfolio/{previewUser.username}
        </span>
      </div>

      {/*
        Scrollable preview area.
        The template is rendered at 50% scale using CSS transform so it fits
        in the panel without cutting off content. The outer div clips overflow
        and is twice the template's rendered height so scrolling works correctly.
      */}
      <div
        className="border border-gray-200 rounded-b-xl overflow-hidden flex-1 bg-white"
        style={{ minHeight: '500px' }}
      >
        <div className="overflow-y-auto h-full">
          <div
            style={{
              transform: 'scale(0.5)',
              transformOrigin: 'top left',
              width: '200%',     // compensate for 0.5 scale so content fills the panel
              pointerEvents: 'none', // prevent clicking links inside the preview
            }}
          >
            <TemplateComponent user={previewUser} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivePreviewPanel;
