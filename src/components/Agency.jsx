import { CheckCircle, Award, MapPin } from 'lucide-react'

const highlights = [
  { icon: Award, text: 'Government Licensed — No. 0661 / PWR' },
  { icon: MapPin, text: 'Based in Sadda, Kurram Agency, KPK' },
  { icon: CheckCircle, text: 'Trusted by hundreds of local job-seekers' },
  { icon: CheckCircle, text: 'Overseas placements across Gulf, Europe & Asia' },
]

export default function Agency() {
  return (
    <section id="agency" className="bg-charcoal py-20 md:py-28 relative">
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <div className="h-px flex-1 max-w-12 bg-accent" />
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Who We Are
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-accent/20 shadow-2xl shadow-black/40">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Shahab Recruiting Agency office"
                className="w-full h-80 md:h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
            </div>
            {/* Decorative corner accent */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-accent rounded-tl-lg" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-accent rounded-br-lg" />
            {/* Badge */}
            <div className="absolute bottom-4 left-4 bg-charcoal/90 backdrop-blur border border-accent/30 rounded-xl px-4 py-3">
              <div className="text-accent font-poppins font-bold text-2xl">0661</div>
              <div className="text-gray-300 text-xs">License No. / PWR</div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="reveal">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
              Shahab Recruiting{' '}
              <span className="text-accent">Agency</span>
            </h2>
            <p className="text-gray-300 font-opensans leading-relaxed mb-6 text-base">
              Shahab Recruiting Agency is a government-registered overseas employment
              agency based in{' '}
              <strong className="text-white">Sadda, Kurram Agency</strong>,
              Khyber Pakhtunkhwa. We bridge the gap between ambitious local talent
              and international employers seeking skilled workers.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8 text-sm">
              With years of experience in overseas recruitment, we offer end-to-end
              support — from documentation and trade testing to visa processing and
              travel arrangements. Our regional roots mean we understand your needs
              and speak your language.
            </p>

            {/* Highlights */}
            <ul className="space-y-3">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center">
                    <Icon size={13} className="text-accent" />
                  </div>
                  <span className="text-gray-200 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
