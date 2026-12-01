import { Lock, Github, ExternalLink } from 'lucide-react';

const PLACEHOLDER_PROJECTS = [
  {
    id: 1,
    title: 'Project Title Here',
    description:
      'Replace this with your project description. Briefly explain what this project does, the problem it solves, and what you learned building it.',
    tags: ['Java', 'OOP'],
    tagStyle: 'rose',
  },
  {
    id: 2,
    title: 'Project Title Here',
    description:
      'Replace this with your project description. Briefly explain what this project does, the problem it solves, and what you learned building it.',
    tags: ['Python', 'DSA'],
    tagStyle: 'lavender',
  },
  {
    id: 3,
    title: 'Project Title Here',
    description:
      'Replace this with your project description. Briefly explain what this project does, the problem it solves, and what you learned building it.',
    tags: ['C', 'Problem Solving'],
    tagStyle: 'rose',
  },
];

function ProjectCard({ project }) {
  return (
    <div className="reveal glass-card overflow-hidden group relative">
      {/* Top gradient bar — appears on hover */}
      <div
        className="h-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(90deg, #f4b8c1 0%, #e8929e 40%, #c9b8e8 100%)',
        }}
      />

      <div className="p-6">
        {/* Badges row */}
        <div className="flex items-center gap-2 mb-4">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{
              background: 'rgba(244,184,193,0.25)',
              border: '1px solid rgba(244,184,193,0.4)',
              color: '#c96b7a',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blush inline-block" />
            editable
          </span>
          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: 'rgba(201,184,232,0.2)',
              border: '1px solid rgba(201,184,232,0.3)',
              color: '#7c5cb4',
            }}
          >
            <Lock size={10} />
            placeholder
          </span>
        </div>

        {/* Title */}
        <h3 className="font-cormorant text-xl font-semibold text-gray-700 mb-2 italic">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={project.tagStyle === 'rose' ? 'tag-rose' : 'tag-lavender'}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer — no fake links, just locked indicator */}
        <div className="flex items-center gap-2 text-xs text-gray-400 border-t border-blush/20 pt-4">
          <Lock size={12} className="text-blush" />
          <span>Add your GitHub repo link when ready</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      {/* Soft background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 90% 20%, rgba(201,184,232,0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="reveal flex justify-center mb-4">
            <span className="pill-label">Projects</span>
          </div>
          <h2 className="reveal delay-100 font-cormorant text-4xl sm:text-5xl font-bold">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="reveal delay-200 text-gray-400 text-sm mt-3 max-w-md mx-auto">
            These cards are placeholders — replace each one with your real project details.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {PLACEHOLDER_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* "More coming soon" dashed card */}
          <div
            className="reveal delay-300 rounded-3xl p-6 flex flex-col items-center justify-center text-center min-h-[220px]"
            style={{
              border: '2px dashed rgba(244,184,193,0.5)',
              background: 'rgba(255,255,255,0.3)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span className="text-3xl mb-3">🌸</span>
            <p className="font-cormorant text-xl font-semibold text-gray-400 italic">
              More Coming Soon
            </p>
            <p className="text-sm text-gray-400 mt-1 max-w-[160px]">
              New projects are on the way ✨
            </p>
          </div>
        </div>

        {/* GitHub profile CTA */}
        <div className="reveal delay-400 flex justify-center mt-8">
          <a
            href="https://github.com/Riyana133"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Github size={18} />
            View GitHub Profile
            <ExternalLink size={14} className="opacity-70" />
          </a>
        </div>
      </div>
    </section>
  );
}
