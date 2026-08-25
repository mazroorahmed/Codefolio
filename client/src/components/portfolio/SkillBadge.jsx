// A single skill badge — accepts a `dark` prop to flip the color scheme
const SkillBadge = ({ name, dark = false }) => {
  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium
        ${dark
          ? 'bg-gray-700 text-gray-200 border border-gray-600'
          : 'bg-blue-50 text-blue-700 border border-blue-200'
        }`}
    >
      {name}
    </span>
  );
};

export default SkillBadge;
