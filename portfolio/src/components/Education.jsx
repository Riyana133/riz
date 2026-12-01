import { useEffect, useRef, useState } from 'react';

function SGPABar({ label, value, percent, delay = 0 }) {
  const [filled, setFilled] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setFilled(true), delay);
          }
        });
      },
      { threshold: 0.3 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={barRef} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">{label}</span>
        <span className="text-sm font-bold text-deep-rose">{value}</span>
      </div>
      <div
        className="w-full h-2.5 rounded-full overflow-hidden"
        style={{ background: 'rgba(244,184,193,0.2)' }}
      >
        <div
          className="h-full rounded-full transition-all ease-out"
          style={{
            width: filled ? `${percent}%` : '0%',
            transitionDuration: '1.4s',
            background: 'linear-gradient(90deg, #f4b8c1 0%, #e8929e 50%, #c96b7a 100%)',
          }}
        />
      </div>
    </div>
  );
}

export default function Education() {
  const chips = [
    { label: 'Avg CGPA', value: '8.68' },
    { label: 'Semesters', value: '2' },
    { label: 'Graduating', value: '2027' },
  ];

  return (
    <section id="education" className="py-24 relative">
      {/* Soft background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(201,184,232,0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="reveal flex justify-center mb-4">
            <span className="pill-label">Education</span>
          </div>
          <h2 className="reveal delay-100 font-cormorant text-4xl sm:text-5xl font-bold">
            Academic{' '}
            <span className="gradient-text">Journey</span>
          </h2>
        </div>

        {/* Main card */}
        <div className="reveal delay-200 glass-card-static overflow-hidden">
          {/* Top gradient bar */}
          <div
            className="h-2"
            style={{
              background: 'linear-gradient(90deg, #f4b8c1 0%, #c9b8e8 50%, #d4a0a8 100%)',
            }}
          />

          <div className="p-8 sm:p-10">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-8">
              {/* Icon box */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(244,184,193,0.4) 0%, rgba(201,184,232,0.3) 100%)',
                  border: '1px solid rgba(244,184,193,0.5)',
                }}
              >
                🎓
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #e8929e, #c96b7a)',
                    }}
                  >
                    Currently Pursuing
                  </span>
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: 'rgba(201,184,232,0.25)',
                      border: '1px solid rgba(201,184,232,0.4)',
                      color: '#7c5cb4',
                    }}
                  >
                    2023 – 2027
                  </span>
                </div>
                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
                  Bachelor of Engineering
                </h3>
                <p className="text-deep-rose font-semibold text-base mt-0.5">
                  Computer Science &amp; Engineering
                </p>
              </div>
            </div>

            {/* College name */}
            <div
              className="flex items-center gap-3 p-4 rounded-2xl mb-8"
              style={{
                background: 'rgba(255,255,255,0.6)',
                border: '1px solid rgba(244,184,193,0.25)',
              }}
            >
              <span className="text-xl">🏫</span>
              <div>
                <p className="font-semibold text-gray-700">
                  PES Institute of Technology and Management
                </p>
                <p className="text-sm text-gray-400">Shivamogga, Karnataka, India</p>
              </div>
            </div>

            {/* SGPA bars */}
            <div className="space-y-5">
              <h4 className="font-cormorant text-xl font-semibold text-gray-700 flex items-center gap-2">
                <span>Academic Performance</span>
                <span className="text-blush">✦</span>
              </h4>
              <SGPABar label="1st Semester" value="SGPA: 8.90" percent={89} delay={200} />
              <SGPABar label="2nd Semester" value="SGPA: 8.45" percent={84.5} delay={400} />
            </div>
          </div>
        </div>

        {/* Stat chips */}
        <div className="reveal delay-400 flex flex-wrap justify-center gap-3 mt-6">
          {chips.map((c) => (
            <div
              key={c.label}
              className="flex items-center gap-2 px-5 py-3 rounded-full text-sm"
              style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(244,184,193,0.4)',
                boxShadow: '0 2px 12px rgba(228,146,158,0.1)',
              }}
            >
              <span className="font-bold text-deep-rose">{c.value}</span>
              <span className="text-gray-400">{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
