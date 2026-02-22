"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin } from "lucide-react"

const areas = [
  {
    name: "Ajman",
    description: "Our headquarters. Full coverage across all areas.",
    primary: true,
  },
  {
    name: "Sharjah",
    description: "Comprehensive service throughout Sharjah emirate.",
    primary: false,
  },
  {
    name: "Dubai",
    description: "Serving all residential and commercial zones.",
    primary: false,
  },
  {
    name: "Umm Al Quwain",
    description: "Extended coverage for complete UAE solutions.",
    primary: false,
  },
]

export function ServiceAreas() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="areas" className="py-24 md:py-32 bg-[#0A0F1C]">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
            Coverage
          </span>
          <h2 className="mb-4 font-mono text-3xl font-bold text-white md:text-5xl text-balance">
            Service Areas
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#94A3B8]">
            We provide professional CCTV installation services across the
            northern emirates and Dubai.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {areas.map((area, index) => (
            <motion.div
              key={area.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl border p-8 text-center transition-all duration-300 ${
                area.primary
                  ? "border-[#2563EB]/50 bg-[#2563EB]/10"
                  : "border-[#1a2744] bg-[#0F1729] hover:border-[#2563EB]/30"
              }`}
            >
              <div
                className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
                  area.primary
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#2563EB]/10 text-[#2563EB]"
                }`}
              >
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-mono text-xl font-bold text-white">
                {area.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
