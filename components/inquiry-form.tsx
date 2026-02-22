"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, CheckCircle } from "lucide-react"

export function InquiryForm() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate(formData: FormData) {
    const errs: Record<string, string> = {}
    const name = formData.get("name") as string
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string

    if (!name?.trim()) errs.name = "Name is required"
    if (!phone?.trim()) errs.phone = "Phone is required"
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Invalid email address"

    return errs
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const errs = validate(formData)

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})
    setSubmitted(true)
  }

  return (
    <section id="inquiry" className="py-24 md:py-32 bg-[#F5F6F8]">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
              Get in Touch
            </span>
            <h2 className="mb-4 font-mono text-3xl font-bold text-[#0A0F1C] md:text-5xl text-balance">
              Request a Free Security Assessment
            </h2>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-[#475569]">
              Fill out the form and our security experts will contact you within
              24 hours with a customized solution and free quote.
            </p>

            <div className="flex flex-col gap-4">
              {[
                "Free on-site consultation",
                "Custom system design",
                "Competitive pricing guarantee",
                "Same-day installation available",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB]/10">
                    <CheckCircle className="h-4 w-4 text-[#2563EB]" />
                  </div>
                  <span className="text-[#0A0F1C] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB]/10">
                  <CheckCircle className="h-8 w-8 text-[#2563EB]" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-[#0A0F1C]">
                  Thank You!
                </h3>
                <p className="text-[#475569]">
                  We have received your inquiry. Our team will contact you
                  shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-lg shadow-[#0A0F1C]/5"
              >
                <div className="flex flex-col gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-[#0A0F1C]"
                    >
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      className="border-[#E2E8F0] bg-[#F8FAFC] text-[#0A0F1C] placeholder:text-[#94A3B8] focus-visible:ring-[#2563EB]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-[#0A0F1C]"
                    >
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+971 XX XXX XXXX"
                      className="border-[#E2E8F0] bg-[#F8FAFC] text-[#0A0F1C] placeholder:text-[#94A3B8] focus-visible:ring-[#2563EB]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-[#0A0F1C]"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      className="border-[#E2E8F0] bg-[#F8FAFC] text-[#0A0F1C] placeholder:text-[#94A3B8] focus-visible:ring-[#2563EB]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="mb-2 block text-sm font-medium text-[#0A0F1C]"
                    >
                      Location
                    </label>
                    <Input
                      id="location"
                      name="location"
                      placeholder="e.g. Ajman, Dubai..."
                      className="border-[#E2E8F0] bg-[#F8FAFC] text-[#0A0F1C] placeholder:text-[#94A3B8] focus-visible:ring-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-[#0A0F1C]"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your security needs..."
                      rows={4}
                      className="border-[#E2E8F0] bg-[#F8FAFC] text-[#0A0F1C] placeholder:text-[#94A3B8] focus-visible:ring-[#2563EB]"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] py-6 text-base font-semibold rounded-lg"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Submit Inquiry
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
