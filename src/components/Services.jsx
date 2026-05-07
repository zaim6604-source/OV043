import { Globe, FileText, Hammer, ClipboardList } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'International Recruitment',
    description:
      'We connect qualified and skilled candidates with reputable overseas employers across the Gulf region and other international markets.',
    color: 'from-green-500/20 to-green-600/10',
    border: 'border-green-500/30',
    iconBg: 'bg-green-500/15',
    iconColor: 'text-green-400',
  },
  {
    icon: FileText,
    title: 'Visa Processing Assistance',
    description:
      'Complete guidance for visa applications, embassy requirements, and document preparation to ensure a smooth and professional process.',
    color: 'from-teal-500/20 to-teal-600/10',
    border: 'border-teal-500/30',
    iconBg: 'bg-teal-500/15',
    iconColor: 'text-teal-400',
  },
  {
    icon: Hammer,
    title: 'Skill Evaluation & Trade Testing',
    description:
      'Professional trade testing and skill verification services designed to improve placement opportunities for overseas employment.',
    color: 'from-emerald-500/20 to-emerald-600/10',
    border: 'border-emerald-500/30',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
  },
  {
    icon: ClipboardList,
    title: 'Documentation & Travel Support',
    description:
      'Assistance with attestation, contracts, medical processing, and travel documentation for a hassle-free overseas journey.',
    color: 'from-lime-500/20 to-lime-600/10',
    border: 'border-lime-500/30',
    iconBg: 'bg-lime-500/15',
    iconColor: 'text-lime-400',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-charcoal-light py-20 md:py-28 relative">
      
      {/* Angled top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden h-10 -translate-y-full">
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          className="w-full h-10"
          fill="none"
        >
          <path d="M0 0L1440 40H0V0Z" fill="#1f2937" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="reveal text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              What We Provide
            </span>
            <div className="h-px w-12 bg-accent" />
          </div>

          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-white mb-4">
            Professional Recruitment Services
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Ovais Traders offers reliable overseas employment and manpower
            solutions with complete support throughout every stage of the
            recruitment and placement process.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`reveal group relative bg-gradient-to-b ${service.color} border ${service.border} rounded-2xl p-6 hover:scale-[1.03] transition-all duration-300 hover:shadow-lg hover:shadow-black/30`}
            >
              
              {/* Icon */}
              <div
                className={`${service.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <service.icon size={22} className={service.iconColor} />
              </div>

              <h3 className="font-poppins font-bold text-white text-lg mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Bottom accent line */}
              <div
                className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-full`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}