export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      {/* Soft background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(244,184,193,0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="reveal flex justify-center mb-4">
            <span className="pill-label">Achievements</span>
          </div>
          <h2 className="reveal delay-100 font-cormorant text-4xl sm:text-5xl font-bold">
            Milestones &amp;{' '}
            <span className="gradient-text">Recognition</span>
          </h2>
        </div>

        {/* Achievement card */}
        <div
          className="reveal delay-200 glass-card-static overflow-hidden"
          style={{ maxWidth: '640px', margin: '0 auto' }}
        >
          {/* Top gradient bar — gold accent */}
          <div
            className="h-1.5"
            style={{
              background: 'linear-gradient(90deg, #d4a843 0%, #f5d78a 50%, #d4a843 100%)',
            }}
          />

          <div className="p-8 sm:p-10 gold-accent">
            {/* Top row: icon + badges */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
              {/* Trophy icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(212,168,67,0.2) 0%, rgba(245,215,138,0.15) 100%)',
                  border: '1.5px solid rgba(212,168,67,0.4)',
                  boxShadow: '0 4px 16px rgba(212,168,67,0.15)',
                }}
              >
                🏆
              </div>

              <div className="flex-1">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #d4a843 0%, #f0c050 100%)',
                      boxShadow: '0 2px 10px rgba(212,168,67,0.35)',
                    }}
                  >
                    🥇 1st Prize
                  </span>
                  <span
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      background: 'rgba(212,168,67,0.12)',
                      border: '1px solid rgba(212,168,67,0.35)',
                      color: '#a07820',
                    }}
                  >
                    2025 – 2026
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-cormorant text-2xl font-bold text-gray-800 leading-tight">
                  Green Energy Chemistry Poster Presentation
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              Awarded first prize for a poster presentation on green energy chemistry, showcasing research on sustainable energy solutions and their chemical principles. Recognized for the clarity, creativity, and depth of the presentation.
            </p>

            {/* Decorative bottom flourish */}
            <div className="flex items-center gap-2 mt-6 pt-5 border-t"
              style={{ borderColor: 'rgba(212,168,67,0.2)' }}
            >
              <span className="text-gold animate-sparkle text-sm">✦</span>
              <span className="text-sm text-gray-400 italic">Academic Achievement</span>
              <span className="text-gold animate-sparkle text-sm" style={{ animationDelay: '0.8s' }}>✦</span>
            </div>
          </div>
        </div>

        {/* Coming soon note */}
        <div className="reveal delay-400 text-center mt-8">
          <p className="text-gray-400 text-sm font-medium tracking-wide">
            ✨ More achievements coming soon ✨
          </p>
        </div>
      </div>
    </section>
  );
}
