import { useState } from 'react'
import { Phone, Mail, MapPin, Send, AlertCircle } from 'lucide-react'

function FacebookIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

const contactInfo = [
  {
    icon: MapPin,
    label: 'Office Address',
    value:
      'Office No. 8, Mezzanine Floor, Royal Centre (106-W), Blue Area, Fazal-e-Haq Road, Islamabad',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+92-51-2348236',
    href: 'tel:+92512348236',
  },
  {
    icon: Phone,
    label: 'Alternate Contact',
    value: '+92-51-2348443',
    href: 'tel:+92512348443',
  },
  {
    icon: Phone,
    label: 'Mobile',
    value: '+92-300-8505501',
    href: 'tel:+923008505501',
  },
  {
    icon: Mail,
    label: 'License',
    value: 'License No. 0834 / RWP',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    jobCountry: '',
    message: '',
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}

    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    if (!form.jobCountry.trim())
      errs.jobCountry = 'Job interest / Country is required'

    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const errs = validate()

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})

    const text = encodeURIComponent(
      `Hello Ovais Traders,\nMy name is ${form.name}.\nPhone: ${form.phone}\nInterested in: ${form.jobCountry}\nMessage: ${
        form.message || 'N/A'
      }`
    )

    window.open(`https://wa.me/923008505501?text=${text}`, '_blank')
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section id="contact" className="bg-charcoal-light py-20 md:py-28 relative">
      
      {/* Angled top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden h-10 -translate-y-full">
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          className="w-full h-10"
          fill="none"
        >
          <path d="M0 40L1440 0H0V40Z" fill="#1f2937" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="reveal text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-accent" />

            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Contact Us
            </span>

            <div className="h-px w-12 bg-accent" />
          </div>

          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-white mb-4">
            Get In Touch With Ovais Traders
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Contact our team for overseas recruitment guidance, visa assistance,
            and international employment opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Left: Info Panel */}
          <div className="reveal space-y-4">
            <div className="bg-charcoal rounded-2xl border border-gray-700 p-6">
              
              <h3 className="font-poppins font-bold text-white text-lg mb-5">
                Office Information
              </h3>

              <ul className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={15} className="text-accent" />
                    </div>

                    <div>
                      <div className="text-gray-500 text-xs mb-0.5">
                        {label}
                      </div>

                      {href ? (
                        <a
                          href={href}
                          className="text-gray-200 text-sm hover:text-accent transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-gray-200 text-sm">
                          {value}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Facebook */}
              <div className="mt-6 pt-5 border-t border-gray-700">
                <a
                  href="https://www.facebook.com/OvaisTraders/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 bg-blue-500/15 rounded-lg flex items-center justify-center">
                    <FacebookIcon size={15} />
                  </div>

                  <span className="text-gray-300 text-sm group-hover:text-blue-400 transition-colors">
                    Follow us on Facebook
                  </span>
                </a>
              </div>
            </div>

            {/* WhatsApp direct */}
            <a
              href="https://wa.me/923008505501"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-accent/10 border border-accent/30 rounded-2xl p-5 hover:bg-accent/15 transition-colors group"
            >
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="black">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>

              <div>
                <div className="text-white font-semibold text-sm">
                  Chat on WhatsApp
                </div>

                <div className="text-gray-400 text-xs">
                  +92 300 8505501
                </div>
              </div>
            </a>
          </div>

          {/* Right: WhatsApp Form */}
          <div className="reveal">
            <div className="bg-charcoal rounded-2xl border border-gray-700 p-6">
              
              <h3 className="font-poppins font-bold text-white text-lg mb-6">
                Send a Message via WhatsApp
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                
                {/* Name */}
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">
                    Full Name <span className="text-accent">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="form-input"
                  />

                  {errors.name && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <AlertCircle size={11} />
                      {errors.name}
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">
                    Phone Number <span className="text-accent">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0300-1234567"
                    className="form-input"
                  />

                  {errors.phone && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <AlertCircle size={11} />
                      {errors.phone}
                    </div>
                  )}
                </div>

                {/* Job Interest */}
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">
                    Job Interest / Country{' '}
                    <span className="text-accent">*</span>
                  </label>

                  <input
                    type="text"
                    name="jobCountry"
                    value={form.jobCountry}
                    onChange={handleChange}
                    placeholder="e.g. Driver, Saudi Arabia"
                    className="form-input"
                  />

                  {errors.jobCountry && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <AlertCircle size={11} />
                      {errors.jobCountry}
                    </div>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Write your message or questions..."
                    className="form-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-glow w-full flex items-center justify-center gap-2 text-sm"
                >
                  <Send size={16} />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}