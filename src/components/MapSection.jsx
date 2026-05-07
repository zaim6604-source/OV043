import { MapPin } from 'lucide-react'

export default function MapSection() {
  return (
    <section className="bg-charcoal py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="reveal flex items-center gap-3 mb-6">
          <MapPin size={18} className="text-accent" />

          <h2 className="font-poppins text-xl font-bold text-white">
            Visit Our Office
          </h2>
        </div>

        <div className="reveal rounded-2xl overflow-hidden border-2 border-accent/20 shadow-2xl shadow-black/40">
          <iframe
            title="Ovais Traders Location"
            src="https://www.google.com/maps?q=Royal+Centre+106-W+Blue+Area+Islamabad&output=embed"
            width="100%"
            height="400"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}