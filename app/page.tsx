import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { InquiryForm } from "@/components/inquiry-form"
import { ServiceAreas } from "@/components/service-areas"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <AboutSection />
      <InquiryForm />
      <ServiceAreas />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
