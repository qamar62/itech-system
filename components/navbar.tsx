"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0F1C]/90 backdrop-blur-xl border-b border-[#1a2744]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-white shadow-sm">
            <Image
              src="/logo.png"
              alt="ITECH System logo"
              fill
              sizes="48px"
              className="object-contain p-1"
              priority
            />
          </div>
          <span className="font-mono text-lg font-bold tracking-tight text-white">
            ITECH SYSTEM
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+971508016045"
            className="flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4" />
            +971 50 801 6045
          </a>
          <Button
            asChild
            className="bg-[#2563EB] text-white hover:bg-[#1D4ED8] rounded-lg"
          >
            <a href="#inquiry">Get Free Quote</a>
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#1a2744] bg-[#0A0F1C]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#94A3B8] transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+971508016045"
                className="flex items-center gap-2 text-base font-medium text-[#94A3B8]"
              >
                <Phone className="h-4 w-4" />
                +971 50 801 6045
              </a>
              <Button
                asChild
                className="w-full bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
              >
                <a href="#inquiry" onClick={() => setMobileOpen(false)}>
                  Get Free Quote
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
