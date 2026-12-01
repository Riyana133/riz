import { Mail, Github, Linkedin, MapPin, ArrowRight } from 'lucide-react';

function ContactCard({ icon, label, value, href, isPlaceholder = false, isExternal = false }) {
  const content = (
    <div
      className={`contact-card glass-card flex items-center gap-4 p-5 ${
        isPlaceholder ? 'opacity-60 cursor-default' : 'cursor-pointer'
      }`}
      style={isPlaceholder ? { pointerEvents: 'none' } : {}}
    >
      {/* Icon circle */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, rgba(244,184,193,0.4) 0%, rgba(201,184,232,0.3) 100%)',
          border: '1px solid rgba(244,184,193,0.5)',
        }}
      >
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-0.5">
          {label}
        </p>
        <p
          className="text-sm font-medium text-deep-rose truncate"
          style={isPlaceholder ? { color: '#9ca3af', fontStyle: 'italic' } : {}}
        >
          {value}
        </p>
        {isPlaceholder && (
          <p className="text-xs text-gray-300 mt-0.5">Coming soon</p>
        )}
      </div>

      {!isPlaceholder && (
        <ArrowRight size={16} className="text-blush flex-shrink-0" />
      )}

      {isPlaceholder && (
        <Linkedin size={16} className="text-gray-300 flex-shrink-0" />
      )}
    </div>
  );

  if (isPlaceholder) return <div>{content}</div>;

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      {/* Soft background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 80% 80%, rgba(244,184,193,0.1) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="reveal flex justify-center mb-4">
            <span className="pill-label">Contact</span>
          </div>
          <h2 className="reveal delay-100 font-cormorant text-4xl sm:text-5xl font-bold">
            Let's <span className="gradient-text">Connect</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: description */}
          <div className="reveal-left space-y-5">
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              I'm always open to new opportunities, collaborations, and conversations. Whether you have a project in mind, want to discuss tech, or simply want to say hello — feel free to reach out!
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              I'm currently looking for internship opportunities where I can contribute, learn, and grow as a developer. Don't hesitate to get in touch.
            </p>

            {/* Location */}
            <div className="flex items-center gap-3 mt-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(244,184,193,0.25)',
                  border: '1px solid rgba(244,184,193,0.4)',
                }}
              >
                <MapPin size={18} className="text-deep-rose" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">📍 Location</p>
                <p className="text-sm text-gray-500">Shivamogga, Karnataka, India</p>
              </div>
            </div>

            {/* Decorative quote */}
            <div
              className="mt-6 p-5 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(244,184,193,0.2) 0%, rgba(201,184,232,0.15) 100%)',
                border: '1px solid rgba(244,184,193,0.3)',
              }}
            >
              <p className="font-greatVibes text-2xl text-deep-rose leading-relaxed">
                "Great things happen when great minds connect."
              </p>
            </div>
          </div>

          {/* Right: contact link cards */}
          <div className="reveal-right space-y-4">
            <ContactCard
              icon={<Mail size={20} className="text-deep-rose" />}
              label="Email"
              value="rizmarizz1436@gmail.com"
              href="mailto:rizmarizz1436@gmail.com"
            />
            <ContactCard
              icon={<Github size={20} className="text-deep-rose" />}
              label="GitHub"
              value="github.com/Riyana133"
              href="https://github.com/Riyana133"
              isExternal
            />
            <ContactCard
              icon={<Linkedin size={20} className="text-gray-300" />}
              label="LinkedIn"
              value="Add your LinkedIn URL here"
              isPlaceholder
            />
          </div>
        </div>
      </div>
    </section>
  );
}
