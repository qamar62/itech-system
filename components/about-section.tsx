"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F5F6F8]">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/about-security.jpg"
                alt="ITECH SYSTEM security control center with multiple monitoring screens"
                width={640}
                height={480}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-[#2563EB]/30 bg-[#0A0F1C] p-6 lg:block">
              <div className="text-3xl font-bold text-[#2563EB] font-mono">10+</div>
              <div className="text-sm text-[#94A3B8]">
                Years of Excellence
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
              About Us
            </span>
            <h2 className="mb-6 font-mono text-3xl font-bold text-[#0A0F1C] md:text-5xl text-balance">
              Your Trusted Security Partner in UAE
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-[#475569]">
              ITECH SYSTEM FZE LLC is a leading provider of security and
              surveillance solutions based in Ajman, UAE. With over a decade of
              experience, we specialize in designing, installing, and maintaining
              cutting-edge CCTV and IP camera systems for residential,
              commercial, and industrial clients.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-[#475569]">
              Our certified team combines deep technical expertise with a
              customer-first approach, ensuring every installation is tailored to
              your specific security requirements and budget.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "500+", label: "Completed Projects" },
                { value: "350+", label: "Happy Clients" },
                { value: "15+", label: "Expert Technicians" },
                { value: "4", label: "Emirates Served" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white border border-[#E2E8F0] p-4">
                  <div className="text-2xl font-bold text-[#2563EB] font-mono">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[#475569]">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
