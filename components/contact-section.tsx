"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Phone, MapPin, Mail, Clock } from "lucide-react"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
            Contact
          </span>
          <h2 className="mb-4 font-mono text-3xl font-bold text-[#0A0F1C] md:text-5xl text-balance">
            Get in Touch
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#475569]">
            Reach out to us for any inquiries about our security services. We
            are here to help protect what matters most.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {[
              {
                icon: Phone,
                title: "Phone & WhatsApp",
                value: "+971 50 801 6045",
                href: "tel:+971508016045",
              },
              {
                icon: MapPin,
                title: "Office Address",
                value:
                  "CWS-IV-224490, 26th Floor, Amber Gem Tower, Ajman, UAE",
                href: undefined,
              },
              {
                icon: Mail,
                title: "Email",
                value: "info@itechsystem.ae",
                href: "mailto:info@itechsystem.ae",
              },
              {
                icon: Clock,
                title: "Working Hours",
                value: "Saturday - Thursday: 8:00 AM - 8:00 PM",
                href: undefined,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-[#0A0F1C]">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-[#475569] transition-colors hover:text-[#2563EB]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[#475569]">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-hidden rounded-2xl border border-[#E2E8F0]"
          >
            <iframe
              title="ITECH SYSTEM FZE LLC Location - Amber Gem Tower, Ajman, UAE"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.7252938785573!2d55.4372549!3d25.4052396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f57c8b1e0bca9%3A0x20b5e2a6e0fc5aa7!2sAmber%20Gem%20Tower%20-%20Ajman!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
