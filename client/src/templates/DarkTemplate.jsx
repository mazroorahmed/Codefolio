import { FiGithub, FiLinkedin, FiTwitter, FiMapPin, FiFileText, FiCode } from 'react-icons/fi';
import SkillBadge from '../components/portfolio/SkillBadge';
import ProjectCard from '../components/portfolio/ProjectCard';
import ContactForm from '../components/portfolio/ContactForm';
import ProBadge from '../components/ProBadge';
import PortfolioAvatar from '../components/portfolio/PortfolioAvatar';

const groupSkillsByCategory = (skills) => {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});
};

const DarkTemplate = ({ user }) => {
  const groupedSkills = groupSkillsByCategory(user.skills || []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">

      {/* ── Nav ── */}
      <nav className="border-b border-gray-800 sticky top-0 bg-gray-900 bg-opacity-95 z-10 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-mono font-bold text-lg text-green-400 flex items-center gap-2">
            &lt;{user.username || user.name} /&gt;
            {user.isPremium && <ProBadge dark />}
          </span>
          <div className="hidden sm:flex items-center gap-6 text-sm text-gray-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-6 py-20 sm:py-32">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-10">
          <PortfolioAvatar
            src={user.profileImage}
            name={user.name}
            username={user.username}
            dark={true}
            className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover text-4xl"
          />

          <div>
            <p className="text-green-400 font-mono text-sm mb-2 flex items-center gap-2">
              <FiCode size={14} /> Hello, world. I'm
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 flex items-center gap-3 flex-wrap">
              {user.name || user.username}
              {user.isPremium && <ProBadge dark />}
            </h1>
            {user.bio && (
              <p className="text-gray-400 text-lg mb-5 max-w-xl leading-relaxed">{user.bio}</p>
            )}
            {user.location && (
              <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-5">
                <FiMapPin size={14} />
                {user.location}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {user.github && (
                <a href={user.github} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-green-400 hover:text-green-400 transition-colors">
                  <FiGithub size={15} /> GitHub
                </a>
              )}
              {user.linkedin && (
                <a href={user.linkedin} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-green-400 hover:text-green-400 transition-colors">
                  <FiLinkedin size={15} /> LinkedIn
                </a>
              )}
              {user.twitter && (
                <a href={user.twitter} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-green-400 hover:text-green-400 transition-colors">
                  <FiTwitter size={15} /> Twitter
                </a>
              )}
              {user.resumeUrl && (
                <a href={user.resumeUrl} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-green-400 text-gray-900 rounded-lg text-sm font-semibold hover:bg-green-300 transition-colors">
                  <FiFileText size={15} /> Resume
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      {user.bio && (
        <section id="about" className="border-t border-gray-800 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              <span className="text-green-400 font-mono mr-2">01.</span>About Me
            </h2>
            <div className="w-16 h-0.5 bg-green-400 mb-6" />
            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">{user.bio}</p>
          </div>
        </section>
      )}

      {/* ── Skills ── */}
      {user.skills?.length > 0 && (
        <section id="skills" className="border-t border-gray-800 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              <span className="text-green-400 font-mono mr-2">02.</span>Skills
            </h2>
            <div className="w-16 h-0.5 bg-green-400 mb-8" />
            <div className="space-y-6">
              {Object.entries(groupedSkills).map(([category, skills]) => (
                <div key={category}>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <SkillBadge key={skill._id} name={skill.name} dark={true} />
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
        <section id="projects" className="border-t border-gray-800 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              <span className="text-green-400 font-mono mr-2">03.</span>Projects
            </h2>
            <div className="w-16 h-0.5 bg-green-400 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {user.projects.map((project) => (
                <ProjectCard key={project._id} project={project} dark={true} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact ── */}
      <section id="contact" className="border-t border-gray-800 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">
            <span className="text-green-400 font-mono mr-2">04.</span>Contact
          </h2>
          <div className="w-16 h-0.5 bg-green-400 mx-auto mb-6" />
          <p className="text-gray-400 mb-8 text-center max-w-md mx-auto">
            Have an opportunity or just want to say hi? Send me a message.
          </p>
          <ContactForm username={user.username} dark={true} />

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {user.github && (
              <a href={user.github} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-green-400 hover:text-green-400 transition-colors">
                <FiGithub size={16} /> GitHub
              </a>
            )}
            {user.linkedin && (
              <a href={user.linkedin} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-green-400 hover:text-green-400 transition-colors">
                <FiLinkedin size={16} /> LinkedIn
              </a>
            )}
            {user.resumeUrl && (
              <a href={user.resumeUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-green-400 text-gray-900 rounded-lg text-sm font-semibold hover:bg-green-300 transition-colors">
                <FiFileText size={15} /> Resume
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-800 py-6 text-center">
        <span className="font-mono text-gray-600 text-sm">// Built with CodeFolio</span>
      </footer>
    </div>
  );
};

export default DarkTemplate;
