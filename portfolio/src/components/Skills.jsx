const ALL_SKILLS = [
  'Java',
  'Python',
  'C',
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Git',
  'GitHub',
  'Problem Solving',
];

const CATEGORIES = [
  {
    icon: '🌸',
    title: 'Languages',
    skills: ['Java', 'Python', 'C'],
    colorFrom: 'rgba(244,184,193,0.4)',
    colorTo: 'rgba(244,184,193,0.1)',
    borderColor: 'rgba(244,184,193,0.5)',
  },
  {
    icon: '🌷',
    title: 'CS Fundamentals',
    skills: ['Data Structures & Algorithms', 'Object-Oriented Programming'],
    colorFrom: 'rgba(201,184,232,0.4)',
    colorTo: 'rgba(201,184,232,0.1)',
    borderColor: 'rgba(201,184,232,0.5)',
  },
  {
    icon: '🌿',
    title: 'Version Control',
    skills: ['Git', 'GitHub'],
    colorFrom: 'rgba(167,219,153,0.3)',
    colorTo: 'rgba(167,219,153,0.05)',
    borderColor: 'rgba(167,219,153,0.4)',
  },
  {
    icon: '✨',
    title: 'Core Abilities',
    skills: ['Problem Solving', 'Logical Thinking'],
    colorFrom: 'rgba(253,215,138,0.3)',
    colorTo: 'rgba(253,215,138,0.05)',
    borderColor: 'rgba(253,215,138,0.5)',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      {/* Soft background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 10% 60%, rgba(244,184,193,0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="reveal flex justify-center mb-4">
            <span className="pill-label">Skills</span>
          </div>
          <h2 className="reveal delay-100 font-cormorant text-4xl sm:text-5xl font-bold">
            My <span className="gradient-text">Toolkit</span>
          </h2>
        </div>

        {/* Skill pill cloud */}
        <div className="reveal delay-200 flex flex-wrap justify-center gap-3 mb-14">
          {ALL_SKILLS.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.title}
              className={`reveal glass-card p-6 ${i % 2 === 1 ? 'delay-200' : 'delay-100'}`}
              style={{
                background: `linear-gradient(135deg, ${cat.colorFrom} 0%, ${cat.colorTo} 100%), rgba(255,255,255,0.65)`,
                borderColor: cat.borderColor,
              }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    border: `1px solid ${cat.borderColor}`,
                  }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-gray-800">
                  {cat.title}
                </h3>
              </div>

              {/* Skills list */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{
                      background: 'rgba(255,255,255,0.75)',
                      border: `1px solid ${cat.borderColor}`,
                      color: '#7a6a72',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
