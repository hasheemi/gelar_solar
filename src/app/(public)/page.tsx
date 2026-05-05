import type { Metadata } from 'next'
import HeroSection from '@/components/landing/HeroSection'
import AboutTeaser from '@/components/landing/AboutTeaser'
import HowItWorks from '@/components/landing/HowItWorks'
import StatsSection from '@/components/landing/StatsSection'
import ShowcaseSection from '@/components/landing/ShowcaseSection'
import TestimonialSection from '@/components/landing/TestimonialSection'
import CTASection from '@/components/landing/CTASection'

export const metadata: Metadata = {
  title: 'GELAR — Platform Komunitas Panel Surya Indonesia',
  description: 'GELAR membantu komunitas RT/RW merencanakan, mengkalkulasi, dan mengadakan panel surya secara kolektif. Lebih akurat, lebih hemat 20–30%, lebih mudah.',
  keywords: ['panel surya', 'komunitas', 'energi terbarukan', 'PLN', 'net metering', 'Indonesia'],
  openGraph: {
    title: 'GELAR — Gerakan Energi Lokal, Aksi Nyata',
    description: 'Platform komunitas untuk perencanaan dan pengadaan kolektif panel surya.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <AboutTeaser />
      <HowItWorks />
      <StatsSection />
      <ShowcaseSection />
      <TestimonialSection />
      <CTASection />
    </>
  )
}
