import { useState } from 'react';

// Renders a profile image with a letter-based fallback.
// If the image URL fails to load, shows the initial letter instead.
// Accepts `dark` to flip the fallback color scheme.
const PortfolioAvatar = ({ src, name, username, dark = false, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const initial = (name || username || '?').charAt(0).toUpperCase();

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={`${name || username} profile photo`}
        loading="lazy"
        className={className}
        onError={() => setImgError(true)}
      />
    );
  }

  // Fallback: colored circle with the first initial
  return (
    <div
      className={`flex items-center justify-center font-bold select-none flex-shrink-0
        ${dark
          ? 'bg-gray-800 border-4 border-green-400 text-green-400'
          : 'bg-primary-100 border-4 border-gray-100 text-primary-600'
        } ${className}`}
    >
      {initial}
    </div>
  );
};

export default PortfolioAvatar;
