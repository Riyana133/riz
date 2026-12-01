import { Mail, Github, FileText } from 'lucide-react';

const NAV_SECTIONS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t pt-14 pb-6"
      style={{
        borderColor: 'rgba(244,184,193,0.25)',
        background: 'rgba(255,255,255,0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {/* Top gradient accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #f4b8c1 30%, #c9b8e8 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              {/* Circular R logo */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-cormorant font-bold text-lg flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #f4b8c1 0%, #e8929e 50%, #c96b7a 100%)',
                  boxShadow: '0 2px 12px rgba(228,146,158,0.35)',
                }}
              >
                R
              </div>
              <span className="font-cormorant text-2xl font-bold text-deep-rose">
                Riyana
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
              A passionate CSE student turning curiosity into code, one project at a time.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">🌸 Shivamogga, Karnataka</span>
            </div>
          </div>

          {/* Column 2: Navigate */}
          <div>
            <h4 className="font-cormorant text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              Navigate
              <span className="text-blush text-sm">✦</span>
            </h4>
            <ul className="space-y-2.5">
              {NAV_SECTIONS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-gray-500 hover:text-deep-rose transition-colors hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span
                      className="w-1 h-1 rounded-full bg-blush opacity-60 group-hover:opacity-100 transition-opacity flex-shrink-0"
                      aria-hidden="true"
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Say Hello */}
          <div>
            <h4 className="font-cormorant text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              Say Hello
              <span className="text-lavender text-sm">✦</span>
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:rizmarizz1436@gmail.com"
                  className="flex items-center gap-2.5 text-sm text-gray-500 hover:text-deep-rose transition-colors group"
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(244,184,193,0.2)',
                      border: '1px solid rgba(244,184,193,0.35)',
                    }}
                  >
                    <Mail size={13} className="text-blush group-hover:text-deep-rose transition-colors" />
                  </span>
                  rizmarizz1436@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Riyana133"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-gray-500 hover:text-deep-rose transition-colors group"
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(244,184,193,0.2)',
                      border: '1px solid rgba(244,184,193,0.35)',
                    }}
                  >
                    <Github size={13} className="text-blush group-hover:text-deep-rose transition-colors" />
                  </span>
                  github.com/Riyana133
                </a>
              </li>
              <li>
                <a
                  href="public/resume.pdf"
                  download="Riyana_Resume.pdf"
                  className="flex items-center gap-2.5 text-sm text-gray-500 hover:text-deep-rose transition-colors group"
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(201,184,232,0.2)',
                      border: '1px solid rgba(201,184,232,0.35)',
                    }}
                  >
                    <FileText size={13} className="text-lavender group-hover:text-deep-rose transition-colors" />
                  </span>
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px my-6"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(244,184,193,0.4) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            ✦ Designed &amp; developed with love by{' '}
            <span className="text-deep-rose font-semibold">Riyana</span> ✦
          </p>
          <p>© {year} Riyana. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
