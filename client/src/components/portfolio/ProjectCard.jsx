import { FiGithub, FiExternalLink } from 'react-icons/fi';

// Project card used in both templates — accepts a `dark` prop
const ProjectCard = ({ project, dark = false }) => {
  return (
    <div
      className={`rounded-xl overflow-hidden border transition-shadow hover:shadow-lg
        ${dark
          ? 'bg-gray-800 border-gray-700'
          : 'bg-white border-gray-200'
        }`}
    >
      {/* Project image */}
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={`${project.title} project screenshot`}
          loading="lazy"
          className="w-full h-48 object-cover"
          onError={(e) => e.target.style.display = 'none'}
        />
      )}

      <div className="p-5">
        {/* Title */}
        <h3 className={`font-bold text-lg mb-2 ${dark ? 'text-white' : 'text-gray-800'}`}>
          {project.title}
        </h3>

        {/* Description */}
        {project.description && (
          <p className={`text-sm mb-3 line-clamp-3 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            {project.description}
          </p>
        )}

        {/* Tech stack badges */}
        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className={`px-2 py-0.5 rounded text-xs font-medium
                  ${dark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors
                ${dark
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-primary-600'
                }`}
            >
              <FiGithub size={15} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors
                ${dark
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-primary-600'
                }`}
            >
              <FiExternalLink size={15} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
