import { Phone, Mail } from 'lucide-react'

export default function TopBar() {
  return (
    <div className="bg-charcoal-light border-b border-gray-700 text-sm text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href="tel:09265206122"
            className="flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <Phone size={13} />
            <span>0926-520612</span>
          </a>
          <a
            href="tel:09265206133"
            className="flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <Phone size={13} />
            <span>0926-520613</span>
          </a>
          <a
            href="tel:03009591141"
            className="flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <Phone size={13} />
            <span>0300-9591141</span>
          </a>
        </div>
        <a
          href="mailto:shahabrecruiting@gmail.com"
          className="flex items-center gap-1.5 hover:text-accent transition-colors"
        >
          <Mail size={13} />
          <span>shahabrecruiting@gmail.com</span>
        </a>
      </div>
    </div>
  )
}
