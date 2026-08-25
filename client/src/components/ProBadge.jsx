// Shown next to a user's name when isPremium is true.
// Accepts a `dark` prop so it works on both light and dark templates.
const ProBadge = ({ dark = false }) => {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold tracking-wide
        ${dark
          ? 'bg-yellow-400 text-gray-900'
          : 'bg-yellow-400 text-gray-900'
        }`}
      title="Premium member"
    >
      ★ PRO
    </span>
  );
};

export default ProBadge;
