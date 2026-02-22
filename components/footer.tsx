import { Phone, MapPin } from "lucide-react"

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "About Us", href: "#about" },
  { label: "Service Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
  { label: "Get Quote", href: "#inquiry" },
]

export function Footer() {
  return (
    <footer className="border-t border-[#1a2744] bg-[#0A0F1C] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Company */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  stroke="white"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              </div>
              <span className="font-mono text-lg font-bold tracking-tight text-white">
                ITECH SYSTEM FZE LLC
              </span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-[#94A3B8]">
              Leading provider of professional CCTV installation and security
              surveillance solutions across UAE.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+971508016045"
                className="flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4" />
                +971 50 801 6045
              </a>
              <div className="flex items-start gap-2 text-sm text-[#94A3B8]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>26th Floor, Amber Gem Tower, Ajman, UAE</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-widest text-white">
              Services
            </h3>
            <div className="flex flex-col gap-3">
              {[
                "CCTV Installation",
                "IP Camera Setup",
                "Wireless Cameras",
                "Maintenance & AMC",
                "Home Security",
                "Office Surveillance",
              ].map((service) => (
                <span key={service} className="text-sm text-[#94A3B8]">
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1a2744] pt-8 text-center">
          <p className="text-sm text-[#64748B]">
            {"\u00A9"} {new Date().getFullYear()} ITECH SYSTEM FZE LLC. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
