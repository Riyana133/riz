import { Github, Mail, ChevronDown, Download, Sparkles } from 'lucide-react';

const SparkleGroup = () => (
  <>
    {/* Top-left sparkle */}
    <span
      className="absolute text-blush animate-sparkle"
      style={{ top: '-18px', left: '12px', fontSize: '14px', animationDelay: '0s' }}
      aria-hidden="true"
    >
      ✦
    </span>
    {/* Top-right sparkle */}
    <span
      className="absolute text-lavender animate-sparkle"
      style={{ top: '8px', right: '-14px', fontSize: '10px', animationDelay: '0.6s' }}
      aria-hidden="true"
    >
      ✦
    </span>
    {/* Bottom-left sparkle */}
    <span
      className="absolute text-rose animate-sparkle"
      style={{ bottom: '14px', left: '-18px', fontSize: '12px', animationDelay: '1.2s' }}
      aria-hidden="true"
    >
      ✦
    </span>
    {/* Bottom-right sparkle */}
    <span
      className="absolute text-blush animate-sparkle"
      style={{ bottom: '-14px', right: '20px', fontSize: '16px', animationDelay: '0.9s' }}
      aria-hidden="true"
    >
      ✦
    </span>
    {/* Middle-right sparkle */}
    <span
      className="absolute text-lavender animate-sparkle"
      style={{ top: '50%', right: '-22px', fontSize: '9px', animationDelay: '1.6s' }}
      aria-hidden="true"
    >
      ✦
    </span>
  </>
);

export default function Hero() {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden"
    >
      {/* Decorative background rings */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #c9b8e8 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #f4b8c1 0%, transparent 70%)',
          transform: 'translate(-30%, 30%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-12 lg:gap-20">

          {/* ── RIGHT: Text content ─────────────────────────────── */}
          <div className="flex-1 max-w-xl text-center lg:text-left">

            {/* Badge */}
            <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-xs font-semibold tracking-wide"
              style={{
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(244,184,193,0.5)',
                color: '#c96b7a',
              }}
            >
              <span className="animated-dot" />
              Open to Internship Opportunities
            </div>

            {/* Name */}
            <h1 className="reveal delay-100 font-cormorant text-7xl sm:text-8xl font-bold leading-none mb-2"
              style={{ color: '#c96b7a' }}
            >
              Riyana
            </h1>

            {/* Script accent */}
            <p className="reveal delay-200 font-greatVibes text-3xl sm:text-4xl mb-4"
              style={{ color: '#c9b8e8' }}
            >
              Computer Science &amp; Dreams ♡
            </p>

            {/* Headline */}
            <h2 className="reveal delay-300 font-cormorant text-2xl sm:text-3xl font-medium italic mb-5"
              style={{ color: '#7a6a72' }}
            >
              Turning Curiosity Into Code.
            </h2>

            {/* Description */}
            <p className="reveal delay-400 text-gray-500 text-base sm:text-lg leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
              I'm a passionate Computer Science Engineering student exploring software development, programming and problem-solving.
            </p>

            {/* Buttons */}
            <div className="reveal delay-500 flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-8">
              <button onClick={scrollToProjects} className="btn-primary">
                <Sparkles size={16} />
                Explore My Work
              </button>
              <a
                href="public/resume.pdf"
                download="Riyana_Resume.pdf"
                className="btn-outline"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* Social links */}
            <div className="reveal delay-600 flex items-center gap-4 justify-center lg:justify-start">
              <a
                href="https://github.com/Riyana133"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-deep-rose transition-colors group"
              >
                <span className="w-9 h-9 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid rgba(244,184,193,0.4)',
                  }}
                >
                  <Github size={16} />
                </span>
                <span className="hidden sm:inline">github.com/Riyana133</span>
              </a>
              <a
                href="mailto:rizmarizz1436@gmail.com"
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-deep-rose transition-colors group"
              >
                <span className="w-9 h-9 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid rgba(244,184,193,0.4)',
                  }}
                >
                  <Mail size={16} />
                </span>
                <span className="hidden sm:inline">rizmarizz1436@gmail.com</span>
              </a>
            </div>
          </div>

          {/* ── LEFT: Photo frame ───────────────────────────────── */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="relative animate-floatSlow">

              {/* Dashed ring 1 */}
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed opacity-40 animate-float pointer-events-none"
                style={{
                  borderColor: '#f4b8c1',
                  transform: 'scale(1.18)',
                  animationDelay: '0.5s',
                  animationDuration: '5s',
                }}
                aria-hidden="true"
              />

              {/* Dashed ring 2 */}
              <div
                className="absolute inset-0 rounded-full border border-dashed opacity-25 animate-float pointer-events-none"
                style={{
                  borderColor: '#c9b8e8',
                  transform: 'scale(1.38)',
                  animationDelay: '1s',
                  animationDuration: '6.5s',
                }}
                aria-hidden="true"
              />

              {/* Sparkle decorations */}
              <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <SparkleGroup />
              </div>

              {/* Photo frame */}
              <div
                className="photo-shimmer relative overflow-hidden"
                style={{
                  width: '250px',
                  height: '310px',
                  borderRadius: '50% 50% 48% 48% / 55% 55% 45% 45%',
                  border: '3px solid rgba(255,255,255,0.9)',
                  outline: '2px solid rgba(244,184,193,0.55)',
                  outlineOffset: '5px',
                  boxShadow: `
                    0 0 0 6px rgba(244,184,193,0.1),
                    0 8px 32px rgba(228,146,158,0.35),
                    0 16px 60px rgba(201,107,122,0.2),
                    0 0 60px rgba(201,184,232,0.2),
                    inset 0 2px 8px rgba(255,255,255,0.6)
                  `,
                }}
              >
                <img
                  src="riyana.jpg"
                  alt="Riyana"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 8%' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const parent = e.target.parentElement;
                    parent.style.display = 'flex';
                    parent.style.alignItems = 'center';
                    parent.style.justifyContent = 'center';
                    parent.style.background = 'linear-gradient(135deg, #fdf0f2 0%, #f0ecfb 100%)';
                    const span = document.createElement('span');
                    span.textContent = '🌸';
                    span.style.fontSize = '80px';
                    parent.appendChild(span);
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center mt-16">
          <button
            onClick={scrollToAbout}
            className="flex flex-col items-center gap-1.5 text-blush hover:text-rose transition-colors animate-bounce2 group"
            aria-label="Scroll down"
          >
            <span className="text-xs font-medium text-gray-400 group-hover:text-rose transition-colors">
              Scroll
            </span>
            <ChevronDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
