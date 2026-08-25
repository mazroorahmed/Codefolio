import { FiGithub, FiLinkedin, FiTwitter, FiMapPin, FiFileText } from 'react-icons/fi';
import SkillBadge from '../components/portfolio/SkillBadge';
import ProjectCard from '../components/portfolio/ProjectCard';
import ContactForm from '../components/portfolio/ContactForm';
import ProBadge from '../components/ProBadge';
import PortfolioAvatar from '../components/portfolio/PortfolioAvatar';

// Groups skills by their category for labelled sections
const groupSkillsByCategory = (skills) => {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});
};

const MinimalTemplate = ({ user }) => {
  const groupedSkills = groupSkillsByCategory(user.skills || []);

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">

      {/* ── Nav ── */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-lg text-gray-900 flex items-center gap-2">
            {user.name || user.username}
            {user.isPremium && <ProBadge />}
          </span>
          <div className="hidden sm:flex items-center gap-6 text-sm text-gray-500">
            <a href="#about" className="hover:text-gray-900 transition-colors">About</a>
            <a href="#skills" className="hover:text-gray-900 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-gray-900 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-gray-900 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-6 py-16 sm:py-24 flex flex-col sm:flex-row items-center gap-10">
        <PortfolioAvatar
          src={user.profileImage}
          name={user.name}
          username={user.username}
          dark={false}
          className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover text-4xl"
        />

        <div>
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-3 flex items-center gap-3 flex-wrap">
            {user.name || user.username}
            {user.isPremium && <ProBadge />}
          </h1>
          {user.bio && (
            <p className="text-lg text-gray-500 mb-4 max-w-xl">{user.bio}</p>
          )}
          {user.location && (
            <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
              <FiMapPin size={14} />
              {user.location}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3">
            {user.github && (
              <a href={user.github} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <FiGithub size={16} /> GitHub
              </a>
            )}
            {user.linkedin && (
              <a href={user.linkedin} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <FiLinkedin size={16} /> LinkedIn
              </a>
            )}
            {user.twitter && (
              <a href={user.twitter} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <FiTwitter size={16} /> Twitter
              </a>
            )}
            {user.resumeUrl && (
              <a href={user.resumeUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-sm bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                <FiFileText size={15} /> Resume
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      {user.bio && (
        <section id="about" className="bg-gray-50 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About</h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">{user.bio}</p>
          </div>
        </section>
      )}

      {/* ── Skills ── */}
      {user.skills?.length > 0 && (
        <section id="skills" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Skills</h2>
            <div className="space-y-6">
              {Object.entries(groupedSkills).map(([category, skills]) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <SkillBadge key={skill._id} name={skill.name} dark={false} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Projects ── */}
      {user.projects?.length > 0 && (
        <section id="projects" className="bg-gray-50 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {user.projects.map((project) => (
                <ProjectCard key={project._id} project={project} dark={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact ── */}
      <section id="contact" className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Get In Touch</h2>
          <p className="text-gray-500 mb-8 text-center max-w-md mx-auto">
            I'm open to new opportunities. Fill out the form and I'll get back to you.
          </p>
          {/* ContactForm sends to the portfolio owner's email via the backend */}
          <ContactForm username={user.username} dark={false} />

          {/* Social links below the form */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {user.github && (
              <a href={user.github} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:border-gray-900 transition-colors">
                <FiGithub size={16} /> GitHub
              </a>
            )}
            {user.linkedin && (
              <a href={user.linkedin} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:border-gray-900 transition-colors">
                <FiLinkedin size={16} /> LinkedIn
              </a>
            )}
            {user.resumeUrl && (
              <a href={user.resumeUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-700 transition-colors">
                <FiFileText size={15} /> Resume
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        Built with CodeFolio
      </footer>
    </div>
  );
};

export default MinimalTemplate;
