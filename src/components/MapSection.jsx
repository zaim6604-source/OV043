import { MapPin } from 'lucide-react'

export default function MapSection() {
  return (
    <section className="bg-charcoal py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal flex items-center gap-3 mb-6">
          <MapPin size={18} className="text-accent" />
          <h2 className="font-poppins text-xl font-bold text-white">
            Find Us on the Map
          </h2>
        </div>

        <div className="reveal rounded-2xl overflow-hidden border-2 border-accent/20 shadow-2xl shadow-black/40">
          <iframe
            title="Shahab Recruiting Agency Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.0!2d71.56449782883571!3d34.00950052563257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAwJzM0LjIiTiA3McKwMzMnNTIuMiJF!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s&zoom=15&markers=34.00950052563257,71.56449782883571"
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
