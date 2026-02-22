"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Camera, Wifi, Wrench, Shield, Home, Video } from "lucide-react"

const services = [
  {
    icon: Camera,
    title: "CCTV Installation",
    description:
      "Complete CCTV camera installation for homes, offices, and commercial spaces with HD and 4K options.",
  },
  {
    icon: Video,
    title: "IP Cameras",
    description:
      "Advanced IP camera systems with remote viewing capabilities, cloud storage, and real-time notifications.",
  },
  {
    icon: Wifi,
    title: "Wireless Cameras",
    description:
      "Wire-free security camera solutions for flexible placement and easy installation without cable clutter.",
  },
  {
    icon: Wrench,
    title: "Maintenance & AMC",
    description:
      "Annual maintenance contracts and regular servicing to keep your security systems running at peak performance.",
  },
  {
    icon: Home,
    title: "Home Security",
    description:
      "Complete home security packages including cameras, alarms, motion sensors, and smart integration.",
  },
  {
    icon: Shield,
    title: "Office Security",
    description:
      "Enterprise-grade surveillance systems for offices with access control and centralized monitoring.",
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-24 md:py-32 bg-[#F5F6F8]">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
            Our Services
          </span>
          <h2 className="mb-4 font-mono text-3xl font-bold text-[#0A0F1C] md:text-5xl text-balance">
            Complete Security Solutions
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#475569]">
            From consultation to installation and ongoing support, we provide
            end-to-end security camera solutions tailored to your needs.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-[#E2E8F0] bg-white p-8 transition-all duration-300 hover:border-[#2563EB]/30 hover:shadow-lg hover:shadow-[#2563EB]/5"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-mono text-lg font-bold text-[#0A0F1C]">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
