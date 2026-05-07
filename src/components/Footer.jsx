import { Phone, Mail, MapPin, Briefcase, ArrowUp } from 'lucide-react'

function FacebookIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Agency', href: '#agency' },
  { label: 'Services', href: '#services' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-charcoal-light border-t border-gray-700 pt-14 pb-6 relative">
      
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Briefcase size={18} className="text-black" />
              </div>

              <div>
                <div className="font-poppins font-bold text-white text-lg leading-tight">
                  Ovais Traders
                </div>

                <div className="text-accent text-xs font-semibold">
                  Overseas Employment Promoters
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
              Government licensed overseas employment and recruitment company
              based in Islamabad, Pakistan. License No. 0834 / RWP.
            </p>

            <a
              href="https://www.facebook.com/OvaisTraders/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/30 hover:bg-blue-500/25 text-blue-400 text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <FacebookIcon size={15} />
              Follow on Facebook
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Quick Links
            </h4>

            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-gray-400 hover:text-accent text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-accent/40 group-hover:bg-accent rounded-full transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Contact
            </h4>

            <ul className="space-y-3">
              
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={13}
                  className="text-accent mt-0.5 flex-shrink-0"
                />

                <span className="text-gray-400 text-xs leading-relaxed">
                  Office No. 8, Mezzanine Floor, Royal Centre (106-W),
                  Blue Area, Fazal-e-Haq Road, Islamabad, Pakistan
                </span>
              </li>

              <li>
                <a
                  href="tel:+92512348236"
                  className="flex items-center gap-2.5 text-gray-400 hover:text-accent text-xs transition-colors"
                >
                  <Phone
                    size={13}
                    className="text-accent flex-shrink-0"
                  />

                  +92-51-2348236
                </a>
              </li>

              <li>
                <a
                  href="tel:+923008505501"
                  className="flex items-center gap-2.5 text-gray-400 hover:text-accent text-xs transition-colors"
                >
                  <Phone
                    size={13}
                    className="text-accent flex-shrink-0"
                  />

                  +92-300-8505501
                </a>
              </li>

              <li>
                <a
                  href="tel:+92512348443"
                  className="flex items-center gap-2.5 text-gray-400 hover:text-accent text-xs transition-colors"
                >
                  <Phone
                    size={13}
                    className="text-accent flex-shrink-0"
                  />

                  +92-51-2348443
                </a>
              </li>

              <li className="flex items-center gap-2.5 text-gray-400 text-xs">
                <Mail
                  size={13}
                  className="text-accent flex-shrink-0"
                />

                License No. 0834 / RWP
              </li>
            </ul>
          </div>
        </div>

        {/* Closing line + copyright */}
        <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div>
            <p className="font-poppins font-bold text-white text-lg">
              "Connecting Talent With Global Opportunities"
            </p>

            <p className="text-gray-500 text-xs mt-1">
              © {new Date().getFullYear()} Ovais Traders. All rights reserved.
            </p>
          </div>

          <button
            onClick={scrollTop}
            className="w-10 h-10 bg-accent/15 border border-accent/30 hover:bg-accent/25 rounded-full flex items-center justify-center text-accent transition-colors"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}