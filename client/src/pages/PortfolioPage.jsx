import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { fetchPublicPortfolio } from '../services/api';
import templateMap from '../templates/templateMap';

const PortfolioPage = () => {
  // useParams works for both /portfolio/:username and /:username
  const { username } = useParams();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPortfolio = async () => {
      // Reset state when username changes
      setLoading(true);
      setNotFound(false);
      setUser(null);

      try {
        const res = await fetchPublicPortfolio(username);
        setUser(res.data);
      } catch (err) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (username) fetchPortfolio();
  }, [username]);

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Loading... | CodeFolio</title>
        </Helmet>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-gray-500 text-sm">Loading portfolio...</p>
          </div>
        </div>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        <Helmet>
          <title>Portfolio Not Found | CodeFolio</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
            <p className="text-gray-500 text-lg mb-2">Portfolio not found</p>
            <p className="text-gray-400 text-sm">
              No user with username{' '}
              <span className="font-mono font-medium text-gray-600">@{username}</span> exists.
            </p>
          </div>
        </div>
      </>
    );
  }

  const displayName = user.name || user.username;
  const pageTitle = `${displayName} | CodeFolio`;
  const metaDescription = user.bio
    ? user.bio.slice(0, 160)
    : `Check out ${displayName}'s developer portfolio on CodeFolio.`;
  const portfolioUrl = `${window.location.origin}/portfolio/${user.username}`;

  const TemplateComponent = templateMap[user.templateId] || templateMap.minimal;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={portfolioUrl} />
        {user.profileImage && <meta property="og:image" content={user.profileImage} />}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        {user.profileImage && <meta name="twitter:image" content={user.profileImage} />}
      </Helmet>
      <TemplateComponent user={user} />
    </>
  );
};

export default PortfolioPage;
