"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, DollarSign, Zap, Headphones } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Certified Technicians",
    description:
      "Our team consists of certified and experienced professionals trained in the latest surveillance technology.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description:
      "Competitive pricing with transparent quotes and no hidden costs. Get the best value for your security investment.",
  },
  {
    icon: Zap,
    title: "Fast Installation",
    description:
      "Quick turnaround times with most installations completed within the same day. Minimal disruption guaranteed.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Round-the-clock technical support and emergency assistance whenever you need it, day or night.",
  },
]

export function WhyChooseUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#0A0F1C]">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
            Why Choose Us
          </span>
          <h2 className="mb-4 font-mono text-3xl font-bold text-white md:text-5xl text-balance">
            Trusted by Hundreds of Clients
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#94A3B8]">
            We deliver reliable, high-quality security solutions with a commitment to your safety and satisfaction.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-[#1a2744] bg-[#0F1729] p-8 text-center transition-all duration-300 hover:border-[#2563EB]/40"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] transition-colors group-hover:bg-[#2563EB]/20">
                <reason.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 font-mono text-lg font-bold text-white">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
