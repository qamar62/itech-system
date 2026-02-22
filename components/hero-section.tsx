"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Shield, MessageCircle } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-security.jpg"
          alt="Professional CCTV security camera system installation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1C]/95 via-[#0A0F1C]/80 to-[#0A0F1C]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-transparent to-transparent" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 md:py-40">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-4 py-2"
          >
            <Shield className="h-4 w-4 text-[#2563EB]" />
            <span className="text-sm font-medium text-[#93C5FD]">
              Trusted Security Solutions in UAE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 font-mono text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl text-balance"
          >
            Professional CCTV{" "}
            <span className="text-[#2563EB]">Installation</span> & Security
            Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-10 max-w-xl text-lg leading-relaxed text-[#94A3B8] md:text-xl"
          >
            Protect your home and business with cutting-edge CCTV and IP camera
            systems. Expert installation across Ajman, Dubai, Sharjah, and all
            UAE.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#2563EB] text-white hover:bg-[#1D4ED8] rounded-lg px-8 py-6 text-base font-semibold"
            >
              <a href="#inquiry">Get Free Quote</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#1a2744] bg-transparent text-white hover:bg-[#1a2744] hover:text-white rounded-lg px-8 py-6 text-base font-semibold"
            >
              <a
                href="https://wa.me/971508016045?text=Hello%2C%20I%20need%20CCTV%20installation%20service"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 flex flex-wrap gap-8 border-t border-[#1a2744] pt-8"
          >
            {[
              { value: "500+", label: "Installations" },
              { value: "24/7", label: "Support" },
              { value: "10+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-white md:text-3xl font-mono">
                  {stat.value}
                </div>
                <div className="text-sm text-[#94A3B8]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
