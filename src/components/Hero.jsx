import { ChevronDown, Shield, Star } from 'lucide-react'

export default function Hero() {
  const scrollDown = () => {
    document.getElementById('agency')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80')",
        }}
      />
      
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-charcoal/75 to-black/80" />
      
      {/* Green accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-green-400 to-accent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          
          {/* Badge */}
          <div className="reveal inline-flex items-center gap-2 bg-accent/15 border border-accent/30 rounded-full px-4 py-1.5 mb-6">
            <Shield size={14} className="text-accent" />
            <span className="text-accent text-sm font-semibold tracking-wide">
              License No. 0834 / RWP — Govt. Approved Recruiting Services
            </span>
          </div>

          {/* Headline */}
          <h1 className="reveal font-poppins text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight text-shadow mb-6">
            Building Pathways{' '}
            <span className="text-accent">For Skilled Professionals</span>
            <br />
            to{' '}
            <span className="relative inline-block">
              International Careers
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-accent/50 rounded-full" />
            </span>
          </h1>

          {/* Subtext */}
          <p className="reveal font-opensans text-gray-200 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
            Ovais Traders provides reliable overseas recruitment, visa guidance,
            and manpower solutions for candidates seeking employment abroad.
            Based in{' '}
            <strong className="text-white">
              Blue Area, Islamabad
            </strong>
            , we are committed to connecting talent with trusted international
            opportunities.
          </p>

          {/* Trust badges */}
          <div className="reveal flex flex-wrap gap-4 mb-10">
            {[
              'Overseas Recruitment',
              'Visa Processing',
              'International Placements',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1"
              >
                <Star size={11} className="text-accent fill-accent" />
                <span className="text-gray-300 text-xs font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="reveal flex flex-wrap gap-4">
            <a
              href="https://wa.me/923008505501"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow flex items-center gap-2 text-base"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Apply via WhatsApp
            </a>

            <button
              onClick={() =>
                document
                  .getElementById('services')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="flex items-center gap-2 border border-white/20 text-white hover:bg-white/5 rounded-lg px-6 py-3 transition-colors text-base font-semibold"
            >
              Our Services
            </button>
          </div>
        </div>
      </div>

      {/* Angled bottom divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 60L1440 0V60H0Z" fill="#111827" />
        </svg>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 hover:text-accent transition-colors"
      >
        <span className="text-xs font-medium">Scroll</span>
        <ChevronDown size={20} className="animate-bounce2" />
      </button>
    </section>
  )
}