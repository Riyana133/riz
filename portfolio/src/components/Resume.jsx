import { FileText, ExternalLink, Download } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative">
      {/* Soft background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,184,232,0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Glass card */}
        <div className="reveal glass-card-static overflow-hidden text-center">
          {/* Top gradient bar */}
          <div
            className="h-1.5"
            style={{
              background: 'linear-gradient(90deg, #c9b8e8 0%, #e8929e 50%, #f4b8c1 100%)',
            }}
          />

          <div className="p-10 sm:p-14">
            {/* Icon */}
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(201,184,232,0.35) 0%, rgba(244,184,193,0.25) 100%)',
                border: '1.5px solid rgba(201,184,232,0.4)',
                boxShadow: '0 4px 20px rgba(201,184,232,0.2)',
              }}
            >
              <FileText size={32} className="text-deep-rose" />
            </div>

            {/* Heading */}
            <h2 className="font-cormorant text-4xl sm:text-5xl font-bold mb-3">
              My <span className="gradient-text">Résumé</span>
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-sm mx-auto">
              Get a complete overview of my education, skills, and experience. Available to view online or download as a PDF.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="public/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={16} />
                View Resume
              </a>
              <a
                href="public/resume.pdf"
                download="Riyana_Resume.pdf"
                className="btn-outline"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* Decorative note */}
            <p className="text-xs text-gray-400 mt-6 italic">
              Opens as PDF · Last updated 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
