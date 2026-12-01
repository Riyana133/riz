import { Github, Mail, ChevronDown, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-20 pb-10 overflow-hidden"
    >
      {/* ── Decorative background blobs ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(201,184,232,0.25) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(244,184,193,0.22) 0%, transparent 70%)',
          transform: 'translate(-30%, 30%)',
          filter: 'blur(60px)',
        }}
      />

      {/* ── Main two-column grid ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <div
          className="grid items-center gap-10 lg:gap-16"
          style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}
        >

          {/* ════════════════════════════════
              LEFT COLUMN — All text content
          ════════════════════════════════ */}
          <div className="flex flex-col items-start">

            {/* Availability badge */}
            <div
              className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-xs font-semibold tracking-wide"
              style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(244,184,193,0.5)',
                color: '#c96b7a',
                boxShadow: '0 2px 12px rgba(200,100,120,0.1)',
              }}
            >
              <span
                style={{
                  width: 8, height: 8,
                  borderRadius: '50%',
                  background: '#4ade80',
                  boxShadow: '0 0 0 3px rgba(74,222,128,0.25)',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              Open to Internship Opportunities
            </div>

            {/* Name */}
            <h1
              className="reveal font-cormorant font-bold leading-none mb-2"
              style={{
                fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                color: '#c96b7a',
                transitionDelay: '0.1s',
              }}
            >
              Riyana
            </h1>

            {/* Script subtitle — single line */}
            <span
              className="reveal font-greatVibes block mb-4 whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
                color: '#c9b8e8',
                transitionDelay: '0.2s',
              }}
            >
              Computer Science &amp; Dreams &#9825;
            </span>

            {/* Headline quote */}
            <h2
              className="reveal font-cormorant font-medium italic mb-4"
              style={{
                fontSize: 'clamp(1.3rem, 2.8vw, 1.9rem)',
                color: '#7a6a72',
                lineHeight: 1.3,
                transitionDelay: '0.3s',
              }}
            >
              &ldquo;Turning Curiosity Into Code.&rdquo;
            </h2>

            {/* Description */}
            <p
              className="reveal text-gray-500 leading-relaxed mb-8"
              style={{
                fontSize: '15px',
                maxWidth: '460px',
                transitionDelay: '0.4s',
              }}
            >
              I&rsquo;m a passionate Computer Science Engineering student exploring
              software development, programming and problem-solving.
            </p>

            {/* Buttons */}
            <div
              className="reveal flex flex-wrap items-center gap-3 mb-8"
              style={{ transitionDelay: '0.5s' }}
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn-primary"
              >
                <ExternalLink size={15} />
                Explore My Work
              </button>
              <a
                href="/resume.pdf"
                download="Riyana_Resume.pdf"
                className="btn-outline"
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>

            {/* Social links */}
            <div
              className="reveal flex items-center gap-5"
              style={{ transitionDelay: '0.6s' }}
            >
              <a
                href="https://github.com/Riyana133"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-deep-rose transition-colors group"
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.75)',
                    border: '1px solid rgba(244,184,193,0.4)',
                  }}
                >
                  <Github size={15} />
                </span>
                github.com/Riyana133
              </a>

              <span style={{ color: 'rgba(201,184,232,0.5)', fontSize: 8 }}>&#9679;</span>

              <a
                href="mailto:rizmarizz1436@gmail.com"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-deep-rose transition-colors group"
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.75)',
                    border: '1px solid rgba(244,184,193,0.4)',
                  }}
                >
                  <Mail size={15} />
                </span>
                rizmarizz1436@gmail.com
              </a>
            </div>
          </div>

          {/* ════════════════════════════════
              RIGHT COLUMN — Photo frame
          ════════════════════════════════ */}
          <div className="reveal flex items-center justify-center flex-shrink-0" style={{ transitionDelay: '0.2s' }}>
            <div className="relative flex items-center justify-center">

              {/* Outer dashed ring */}
              <div
                aria-hidden="true"
                className="absolute rounded-full border border-dashed pointer-events-none"
                style={{
                  width: 340, height: 340,
                  borderColor: 'rgba(201,184,232,0.28)',
                  animation: 'floatPhoto 7s ease-in-out infinite',
                }}
              />
              {/* Inner dashed ring */}
              <div
                aria-hidden="true"
                className="absolute rounded-full border border-dashed pointer-events-none"
                style={{
                  width: 300, height: 300,
                  borderColor: 'rgba(244,184,193,0.38)',
                  animation: 'floatPhoto 5s ease-in-out infinite reverse',
                }}
              />

              {/* Sparkle dots */}
              {[
                { w:10,h:10, top:'4%',  left:'-5%',  bg:'linear-gradient(135deg,#f4b8c1,#c9b8e8)', delay:'0s',   shadow:'0 0 10px rgba(244,184,193,0.9)' },
                { w:7, h:7,  top:'15%', right:'-5%', bg:'linear-gradient(135deg,#c9b8e8,#f4b8c1)', delay:'1s',   shadow:'0 0 8px rgba(201,184,232,0.9)' },
                { w:8, h:8,  bottom:'15%',left:'-5%',bg:'linear-gradient(135deg,#f4b8c1,#c9b8e8)', delay:'0.5s', shadow:'0 0 9px rgba(244,184,193,0.9)' },
                { w:6, h:6,  bottom:'5%',right:'-4%',bg:'linear-gradient(135deg,#c9b8e8,#d4a0a8)', delay:'2s',   shadow:'0 0 7px rgba(201,184,232,0.9)' },
                { w:5, h:5,  top:'38%', right:'-5%', bg:'linear-gradient(135deg,#d4a0a8,#c9b8e8)', delay:'1.5s', shadow:'0 0 6px rgba(212,160,168,0.9)' },
              ].map((s, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: s.w, height: s.h,
                    background: s.bg,
                    top: s.top, left: s.left,
                    right: s.right, bottom: s.bottom,
                    boxShadow: s.shadow,
                    animation: `sparkleAnim 3.5s ease-in-out infinite ${s.delay}`,
                    zIndex: 3,
                  }}
                />
              ))}

              {/* Photo frame */}
              <div
                className="relative overflow-hidden flex-shrink-0"
                style={{
                  width: 268,
                  height: 326,
                  borderRadius: '50%',
                  border: '3px solid rgba(255,255,255,0.95)',
                  outline: '2.5px solid rgba(244,184,193,0.5)',
                  outlineOffset: '6px',
                  boxShadow: `
                    0 0 0 8px rgba(255,255,255,0.4),
                    0 0 30px rgba(244,184,193,0.5),
                    0 0 60px rgba(201,184,232,0.3),
                    0 20px 50px rgba(200,120,140,0.22)
                  `,
                  animation: 'floatPhoto 5s ease-in-out infinite',
                  zIndex: 1,
                }}
              >
                {imgError ? (
                  <div
                    className="w-full h-full flex items-center justify-center text-7xl"
                    style={{
                      background: 'linear-gradient(145deg, rgba(244,184,193,0.3), rgba(201,184,232,0.3))',
                    }}
                  >
                    🌸
                  </div>
                ) : (
                  <img
                    src="https://raw.githubusercontent.com/Riyana133/riz/main/riyana.jpg"
                    alt="Riyana"
                    className="w-full h-full"
                    style={{ objectFit: 'cover', objectPosition: 'center 8%' }}
                    onError={() => setImgError(true)}
                  />
                )}
                {/* Shimmer overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(201,184,232,0.08) 100%)',
                    zIndex: 2,
                  }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Scroll cue */}
        <div className="flex justify-center mt-14">
          <button
            onClick={() => scrollTo('about')}
            aria-label="Scroll down"
            className="flex flex-col items-center gap-1.5 text-blush hover:text-rose transition-colors"
            style={{ background: 'none', border: 'none', cursor: 'pointer', animation: 'bounceCue 1.6s ease-in-out infinite' }}
          >
            <span className="text-xs font-medium text-gray-400 tracking-widest uppercase">Scroll</span>
            <ChevronDown size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* ── Keyframes injected inline ── */}
      <style>{`
        @keyframes floatPhoto {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          40%      { transform: translateY(-12px) rotate(0.5deg); }
          70%      { transform: translateY(-6px) rotate(-0.3deg); }
        }
        @keyframes sparkleAnim {
          0%,100% { transform: translateY(0) scale(1); opacity: 0.7; }
          50%      { transform: translateY(-8px) scale(1.3); opacity: 1; }
        }
        @keyframes bounceCue {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(5px); }
        }
        @media (max-width: 900px) {
          #home .grid {
            grid-template-columns: 1fr !important;
            justify-items: center;
          }
          #home .flex.flex-col.items-start {
            align-items: center !important;
            text-align: center !important;
          }
          #home .flex.flex-wrap.items-center.gap-3 {
            justify-content: center;
          }
          #home .flex.items-center.gap-5 {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
