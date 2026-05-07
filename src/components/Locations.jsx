import { MapPin, Navigation, Globe2 } from 'lucide-react'

const destinations = [
  'Saudi Arabia',
  'United Arab Emirates',
  'Qatar',
  'Kuwait',
  'Oman',
  'Bahrain',
  'Malaysia',
  'South Korea',
]

export default function Locations() {
  return (
    <section id="locations" className="bg-charcoal py-20 md:py-28 relative overflow-hidden">
      
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Info */}
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                Our Location
              </span>
            </div>

            <h2 className="reveal font-poppins text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Based in{' '}
              <span className="text-accent">Islamabad</span>,<br />
              Serving International Markets
            </h2>

            <p className="reveal text-gray-300 leading-relaxed mb-8 text-sm">
              Ovais Traders operates from the commercial center of{' '}
              <strong className="text-white">Blue Area, Islamabad</strong>,
              providing professional overseas recruitment and manpower services
              for candidates seeking employment opportunities abroad.
            </p>

            {/* Location card */}
            <div className="reveal bg-charcoal-light border border-gray-700 rounded-2xl p-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Navigation size={22} className="text-accent" />
                </div>

                <div>
                  <div className="text-white font-semibold mb-1">
                    Office No. 8, Mezzanine Floor
                  </div>

                  <div className="text-gray-400 text-sm">
                    Royal Centre (106-W), Blue Area
                  </div>

                  <div className="text-gray-400 text-sm">
                    Fazal-e-Haq Road, Islamabad
                  </div>

                  <div className="text-gray-400 text-sm">
                    Islamabad Capital Territory, Pakistan
                  </div>

                  <div className="text-accent/60 text-xs mt-2 font-mono">
                    Islamabad Business District
                  </div>
                </div>
              </div>
            </div>

            {/* Destination countries */}
            <div className="reveal">
              <div className="flex items-center gap-2 mb-4">
                <Globe2 size={16} className="text-accent" />
                <span className="text-gray-300 text-sm font-semibold">
                  Recruitment Destinations
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {destinations.map((country) => (
                  <span
                    key={country}
                    className="bg-charcoal-light border border-gray-700 hover:border-accent/40 hover:text-accent text-gray-300 text-xs px-3 py-1.5 rounded-full transition-colors"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-accent/20 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80"
                alt="Islamabad Business District"
                className="w-full h-80 md:h-[440px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-charcoal/50 to-charcoal/20" />
            </div>

            {/* Animated map pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-12 h-12 rounded-full bg-accent/20 animate-ping2" />

                <div className="relative z-10 w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/40">
                  <MapPin size={16} className="text-black" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}