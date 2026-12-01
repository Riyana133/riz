import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import useActiveSection from '../hooks/useActiveSection';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/70 backdrop-blur-xl shadow-pink-sm border-b border-blush/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2.5 group"
            aria-label="Go to home"
          >
            {/* Circular "R" gradient mark */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-cormorant font-bold text-lg shadow-pink-md flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #f4b8c1 0%, #e8929e 50%, #c96b7a 100%)',
              }}
            >
              R
            </div>
            <span className="font-cormorant text-xl font-semibold text-deep-rose tracking-wide group-hover:text-rose transition-colors">
              Riyana
            </span>
          </button>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                  activeSection === link.id
                    ? 'text-deep-rose'
                    : 'text-gray-500 hover:text-deep-rose'
                }`}
              >
                {link.label}
                {/* Active underline */}
                {activeSection === link.id && (
                  <span
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #e8929e, #c9b8e8)',
                    }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="public/resume.pdf"
              download="Riyana_Resume.pdf"
              className="hidden sm:inline-flex btn-primary text-sm py-2 px-5"
            >
              Resume
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl text-deep-rose hover:bg-blush/20 transition-colors"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-blush/20 animate-slideDown"
          style={{
            background: 'rgba(253,244,245,0.96)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
                  activeSection === link.id
                    ? 'bg-blush/30 text-deep-rose font-semibold'
                    : 'text-gray-500 hover:bg-blush/15 hover:text-deep-rose'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="public/resume.pdf"
              download="Riyana_Resume.pdf"
              className="mt-2 btn-primary text-sm text-center"
              onClick={() => setMenuOpen(false)}
            >
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
