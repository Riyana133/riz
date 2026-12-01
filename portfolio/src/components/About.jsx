export default function About() {
  const stats = [
    { label: 'Year', value: '2nd Year' },
    { label: 'Branch', value: 'CSE' },
    { label: 'College', value: 'PESITM' },
  ];

  const traits = [
    { icon: '🌸', title: 'Developer Mindset', desc: 'I approach every challenge with a systematic, solution-oriented perspective.' },
    { icon: '✨', title: 'Curious Learner', desc: 'Always exploring new technologies and expanding my knowledge base.' },
    { icon: '🎯', title: 'Goal-Oriented', desc: 'Focused on building meaningful skills and achieving impactful results.' },
    { icon: '💡', title: 'Problem Solver', desc: 'I love breaking down complex problems into elegant, logical solutions.' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <div className="reveal flex justify-center mb-4">
            <span className="pill-label">About Me</span>
          </div>
          <h2 className="reveal delay-100 font-cormorant text-4xl sm:text-5xl font-bold">
            Passionate about{' '}
            <span className="gradient-text">Code &amp; Creativity</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: text content */}
          <div className="lg:col-span-3 space-y-5">
            <p className="reveal text-gray-600 text-base sm:text-lg leading-relaxed">
              Hi! I'm Riyana, a 2nd-year Computer Science Engineering student at{' '}
              <span className="font-semibold text-deep-rose">
                PES Institute of Technology and Management, Shivamogga
              </span>
              . I'm passionate about software development and love the process of turning ideas into working, meaningful programs.
            </p>
            <p className="reveal delay-100 text-gray-600 text-base sm:text-lg leading-relaxed">
              My academic journey has been driven by a genuine curiosity for how technology works under the hood. From mastering core programming languages like Java, Python, and C to exploring Data Structures &amp; Algorithms, I'm building a strong foundation for a career in software engineering.
            </p>
            <p className="reveal delay-200 text-gray-600 text-base sm:text-lg leading-relaxed">
              Beyond academics, I believe that great developers combine technical skills with creativity and perseverance. I'm actively looking for opportunities to apply what I've learned, grow through real-world projects, and collaborate with like-minded people.
            </p>

            {/* Stat cards */}
            <div className="reveal delay-300 grid grid-cols-3 gap-3 mt-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-card text-center py-4 px-3"
                  style={{ borderRadius: '1rem' }}
                >
                  <p className="font-cormorant text-xl font-bold text-deep-rose leading-tight">
                    {s.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: trait cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <div
                key={t.title}
                className={`reveal glass-card p-5 ${i % 2 === 1 ? 'delay-200' : 'delay-100'}`}
              >
                <div className="text-2xl mb-3">{t.icon}</div>
                <h3 className="font-cormorant text-lg font-semibold text-deep-rose mb-1">
                  {t.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Floral divider */}
        <div className="reveal delay-400 floral-divider mt-14">
          <span>✿</span>
          <span>✦</span>
          <span>✿</span>
        </div>
      </div>
    </section>
  );
}
